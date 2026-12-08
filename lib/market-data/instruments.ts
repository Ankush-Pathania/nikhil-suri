import type { AssetId, InstrumentConfig, Timeframe } from "./types";

export const INSTRUMENTS: readonly InstrumentConfig[] = [
  {
    id: "BTC/USDT",
    label: "BTC/USDT",
    base: "BTC",
    quote: "USDT",
    category: "crypto",
    providerSymbol: "BTCUSDT",
    providerName: "Binance Public",
    enabled: true,
    pricePrecision: 2,
    volumeLabel: "24H VOL (BTC)",
  },
  {
    id: "ETH/USDT",
    label: "ETH/USDT",
    base: "ETH",
    quote: "USDT",
    category: "crypto",
    providerSymbol: "ETHUSDT",
    providerName: "Binance Public",
    enabled: true,
    pricePrecision: 2,
    volumeLabel: "24H VOL (ETH)",
  },
  {
    id: "SOL/USDT",
    label: "SOL/USDT",
    base: "SOL",
    quote: "USDT",
    category: "crypto",
    providerSymbol: "SOLUSDT",
    providerName: "Binance Public",
    enabled: true,
    pricePrecision: 2,
    volumeLabel: "24H VOL (SOL)",
  },
  {
    id: "EUR/USD",
    label: "EUR/USD",
    base: "EUR",
    quote: "USD",
    category: "forex",
    providerSymbol: "EUR/USD",
    providerName: "Forex Feed (Unconfigured)",
    enabled: false,
    pricePrecision: 5,
    volumeLabel: "24H VOL",
    disabledReason:
      "Requires a licensed server-side forex market-data API key (e.g., Twelve Data or OANDA).",
  },
  {
    id: "GBP/USD",
    label: "GBP/USD",
    base: "GBP",
    quote: "USD",
    category: "forex",
    providerSymbol: "GBP/USD",
    providerName: "Forex Feed (Unconfigured)",
    enabled: false,
    pricePrecision: 5,
    volumeLabel: "24H VOL",
    disabledReason:
      "Requires a licensed server-side forex market-data API key (e.g., Twelve Data or OANDA).",
  },
  {
    id: "XAU/USD",
    label: "XAU/USD",
    base: "XAU",
    quote: "USD",
    category: "forex",
    providerSymbol: "XAU/USD",
    providerName: "Metals Feed (Unconfigured)",
    enabled: false,
    pricePrecision: 2,
    volumeLabel: "24H VOL",
    disabledReason:
      "Requires a licensed server-side precious metals data feed API key.",
  },
] as const;

export const INSTRUMENT_MAP: Record<AssetId, InstrumentConfig> =
  INSTRUMENTS.reduce(
    (acc, item) => {
      acc[item.id] = item;
      return acc;
    },
    {} as Record<AssetId, InstrumentConfig>
  );

export const CRYPTO_INSTRUMENTS = INSTRUMENTS.filter(
  (item) => item.category === "crypto"
);

export const FOREX_INSTRUMENTS = INSTRUMENTS.filter(
  (item) => item.category === "forex"
);

export const TIMEFRAMES: readonly { value: Timeframe; label: string }[] = [
  { value: "1m", label: "1M" },
  { value: "5m", label: "5M" },
  { value: "15m", label: "15M" },
  { value: "1h", label: "1H" },
  { value: "4h", label: "4H" },
  { value: "1d", label: "1D" },
] as const;

export function formatPrice(value: number | null | undefined, precision = 2): string {
  if (value === null || value === undefined || !Number.isFinite(value)) {
    return "--";
  }
  return value.toLocaleString("en-US", {
    minimumFractionDigits: precision,
    maximumFractionDigits: precision,
  });
}

export function formatCompactVolume(value: number | null | undefined): string {
  if (value === null || value === undefined || !Number.isFinite(value)) {
    return "--";
  }
  if (value >= 1_000_000_000) return `${(value / 1_000_000_000).toFixed(2)}B`;
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(2)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(2)}K`;
  return value.toFixed(2);
}

export function formatPercent(value: number | null | undefined): string {
  if (value === null || value === undefined || !Number.isFinite(value)) {
    return "--";
  }
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(2)}%`;
}

export function formatUtcTime(timestampMs: number | null | undefined): string {
  if (!timestampMs || !Number.isFinite(timestampMs)) return "--:--:--";
  const d = new Date(timestampMs);
  return `${d.toISOString().slice(11, 19)} UTC`;
}
