import type {
  AssetId,
  MarketCandle,
  MarketDataError,
  MarketDataProvider,
  MarketTickerSnapshot,
  Timeframe,
} from "../types";

const REST_BASES = [
  "https://data-api.binance.vision/api/v3",
  "https://api.binance.com/api/v3",
] as const;

const WS_BASE = "wss://data-stream.binance.vision/stream";
const REQUEST_TIMEOUT_MS = 10_000;

export class ProviderRequestError extends Error {
  readonly details: MarketDataError;

  constructor(details: MarketDataError) {
    super(details.message);
    this.name = "ProviderRequestError";
    this.details = details;
  }
}

async function fetchWithFallback<T>(
  path: string,
  signal?: AbortSignal
): Promise<T> {
  let lastError: unknown;

  for (const base of REST_BASES) {
    const controller = new AbortController();
    const timeoutId = globalThis.setTimeout(
      () => controller.abort(new Error("Request timeout")),
      REQUEST_TIMEOUT_MS
    );

    const onExternalAbort = () => controller.abort(signal?.reason);
    if (signal) {
      if (signal.aborted) {
        globalThis.clearTimeout(timeoutId);
        throw new DOMException("Aborted", "AbortError");
      }
      signal.addEventListener("abort", onExternalAbort, { once: true });
    }

    try {
      const response = await fetch(`${base}${path}`, {
        signal: controller.signal,
        cache: "no-store",
      });

      if (response.status === 429 || response.status === 418) {
        const retryHeader = response.headers.get("Retry-After");
        const retrySeconds = retryHeader ? Number.parseInt(retryHeader, 10) : 30;
        throw new ProviderRequestError({
          code: "RATE_LIMIT",
          message: "Provider rate limit reached. Cooling down before retrying.",
          retryAfterMs: Number.isFinite(retrySeconds) ? retrySeconds * 1000 : 30_000,
        });
      }

      if (!response.ok) {
        throw new ProviderRequestError({
          code: "UNAVAILABLE",
          message: `Market data unavailable (HTTP ${response.status}).`,
        });
      }

      return (await response.json()) as T;
    } catch (err) {
      if (signal?.aborted) throw err;
      if (err instanceof ProviderRequestError && err.details.code === "RATE_LIMIT") {
        throw err;
      }
      lastError = err;
    } finally {
      globalThis.clearTimeout(timeoutId);
      signal?.removeEventListener("abort", onExternalAbort);
    }
  }

  if (lastError instanceof ProviderRequestError) {
    throw lastError;
  }

  const isTimeout =
    lastError instanceof Error &&
    (lastError.name === "AbortError" || lastError.message.includes("timeout"));

  throw new ProviderRequestError({
    code: isTimeout ? "TIMEOUT" : "NETWORK",
    message: isTimeout
      ? "Market-data request timed out."
      : "Unable to reach public crypto market-data endpoints.",
  });
}

type RawBinanceKline = [
  number,
  string,
  string,
  string,
  string,
  string,
  number,
  string,
  number,
  string,
  string,
  string,
];

interface RawBinance24hrTicker {
  symbol: string;
  lastPrice: string;
  priceChangePercent: string;
  highPrice: string;
  lowPrice: string;
  volume: string;
  quoteVolume: string;
  closeTime: number;
}

export const binancePublicProvider: MarketDataProvider = {
  name: "Binance Public",

  async fetchHistoricalCandles(
    symbol: string,
    timeframe: Timeframe,
    limit = 320,
    signal?: AbortSignal
  ): Promise<MarketCandle[]> {
    const query = `/klines?symbol=${encodeURIComponent(symbol)}&interval=${encodeURIComponent(
      timeframe
    )}&limit=${limit}`;

    const rows = await fetchWithFallback<RawBinanceKline[]>(query, signal);
    const seen = new Set<number>();
    const candles: MarketCandle[] = [];

    for (const row of rows) {
      const time = Math.floor(row[0] / 1000);
      if (seen.has(time)) continue;
      seen.add(time);

      const open = Number.parseFloat(row[1]);
      const high = Number.parseFloat(row[2]);
      const low = Number.parseFloat(row[3]);
      const close = Number.parseFloat(row[4]);
      const volume = Number.parseFloat(row[5]);

      if (
        !Number.isFinite(open) ||
        !Number.isFinite(high) ||
        !Number.isFinite(low) ||
        !Number.isFinite(close)
      ) {
        continue;
      }

      candles.push({
        time,
        open,
        high,
        low,
        close,
        volume: Number.isFinite(volume) ? volume : 0,
      });
    }

    candles.sort((a, b) => a.time - b.time);
    return candles;
  },

  async fetchTicker24h(
    asset: AssetId,
    symbol: string,
    signal?: AbortSignal
  ): Promise<MarketTickerSnapshot> {
    const raw = await fetchWithFallback<RawBinance24hrTicker>(
      `/ticker/24hr?symbol=${encodeURIComponent(symbol)}`,
      signal
    );

    return {
      asset,
      symbol: raw.symbol,
      price: Number.parseFloat(raw.lastPrice),
      changePercent24h: Number.parseFloat(raw.priceChangePercent),
      high24h: Number.parseFloat(raw.highPrice),
      low24h: Number.parseFloat(raw.lowPrice),
      volume24h: Number.parseFloat(raw.volume),
      quoteVolume24h: Number.parseFloat(raw.quoteVolume),
      updatedAt: Date.now(),
      provider: this.name,
      freshness: "historical",
    };
  },

  createStreamUrl(symbol: string, timeframe: Timeframe): string {
    const lower = symbol.toLowerCase();
    return `${WS_BASE}?streams=${lower}@kline_${timeframe}/${lower}@ticker`;
  },
};

export async function fetchCryptoTickerStrip(
  assets: readonly { asset: AssetId; symbol: string }[],
  signal?: AbortSignal
): Promise<MarketTickerSnapshot[]> {
  const symbolsParam = encodeURIComponent(
    JSON.stringify(assets.map((item) => item.symbol))
  );
  const rows = await fetchWithFallback<RawBinance24hrTicker[]>(
    `/ticker/24hr?symbols=${symbolsParam}`,
    signal
  );

  const bySymbol = new Map(rows.map((r) => [r.symbol, r]));
  const out: MarketTickerSnapshot[] = [];

  for (const item of assets) {
    const raw = bySymbol.get(item.symbol);
    if (!raw) continue;
    out.push({
      asset: item.asset,
      symbol: raw.symbol,
      price: Number.parseFloat(raw.lastPrice),
      changePercent24h: Number.parseFloat(raw.priceChangePercent),
      high24h: Number.parseFloat(raw.highPrice),
      low24h: Number.parseFloat(raw.lowPrice),
      volume24h: Number.parseFloat(raw.volume),
      quoteVolume24h: Number.parseFloat(raw.quoteVolume),
      updatedAt: Date.now(),
      provider: binancePublicProvider.name,
      freshness: "realtime",
    });
  }

  return out;
}

export type ParsedBinanceStreamEvent =
  | {
      type: "kline";
      symbol: string;
      candle: MarketCandle;
      isClosed: boolean;
      eventTime: number;
    }
  | {
      type: "ticker";
      symbol: string;
      price: number;
      changePercent24h: number;
      high24h: number;
      low24h: number;
      volume24h: number;
      quoteVolume24h: number;
      eventTime: number;
    };

export function parseBinanceStreamMessage(
  rawData: string
): ParsedBinanceStreamEvent | null {
  try {
    const envelope = JSON.parse(rawData) as {
      stream?: string;
      data?: Record<string, unknown>;
    };

    const payload = envelope.data ?? (envelope as Record<string, unknown>);
    const eventType = payload.e;

    if (eventType === "kline" && typeof payload.k === "object" && payload.k !== null) {
      const k = payload.k as Record<string, unknown>;
      const time = Math.floor(Number(k.t) / 1000);
      const open = Number.parseFloat(String(k.o));
      const high = Number.parseFloat(String(k.h));
      const low = Number.parseFloat(String(k.l));
      const close = Number.parseFloat(String(k.c));
      const volume = Number.parseFloat(String(k.v));

      if (
        !Number.isFinite(time) ||
        !Number.isFinite(open) ||
        !Number.isFinite(high) ||
        !Number.isFinite(low) ||
        !Number.isFinite(close)
      ) {
        return null;
      }

      return {
        type: "kline",
        symbol: String(payload.s ?? k.s ?? ""),
        candle: {
          time,
          open,
          high,
          low,
          close,
          volume: Number.isFinite(volume) ? volume : 0,
        },
        isClosed: Boolean(k.x),
        eventTime: Number(payload.E ?? Date.now()),
      };
    }

    if (eventType === "24hrTicker") {
      const price = Number.parseFloat(String(payload.c));
      const changePercent24h = Number.parseFloat(String(payload.P));
      const high24h = Number.parseFloat(String(payload.h));
      const low24h = Number.parseFloat(String(payload.l));
      const volume24h = Number.parseFloat(String(payload.v));
      const quoteVolume24h = Number.parseFloat(String(payload.q));

      if (!Number.isFinite(price)) return null;

      return {
        type: "ticker",
        symbol: String(payload.s ?? ""),
        price,
        changePercent24h,
        high24h,
        low24h,
        volume24h,
        quoteVolume24h,
        eventTime: Number(payload.E ?? Date.now()),
      };
    }

    return null;
  } catch {
    return null;
  }
}
