"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { INSTRUMENT_MAP } from "@/lib/market-data/instruments";
import {
  binancePublicProvider,
  getUnconfiguredForexError,
  parseBinanceStreamMessage,
  ProviderRequestError,
  type ForexInstrumentId,
} from "@/lib/market-data/providers";
import type {
  AssetId,
  ConnectionStatus,
  MarketCandle,
  MarketDataError,
  MarketTickerSnapshot,
  Timeframe,
} from "@/lib/market-data/types";

const MAX_RECONNECT_ATTEMPTS = 6;
const WS_CONNECT_TIMEOUT_MS = 8_000;
const STALE_DATA_THRESHOLD_MS = 25_000;
const TICKER_UI_THROTTLE_MS = 300;

export interface UseMarketDataOptions {
  asset: AssetId;
  timeframe: Timeframe;
  enabled: boolean;
  onLiveCandle?: (candle: MarketCandle) => void;
}

export interface UseMarketDataResult {
  candles: MarketCandle[];
  ticker: MarketTickerSnapshot | null;
  status: ConnectionStatus;
  isLoadingHistory: boolean;
  error: MarketDataError | null;
  retry: () => void;
}

/**
 * Manages historical OHLCV loading and real-time WebSocket streaming with
 * exponential backoff, stale-data detection, abort safety, and zero-re-render
 * imperative candle updates.
 */
export function useMarketData({
  asset,
  timeframe,
  enabled,
  onLiveCandle,
}: UseMarketDataOptions): UseMarketDataResult {
  const [candles, setCandles] = useState<MarketCandle[]>([]);
  const [ticker, setTicker] = useState<MarketTickerSnapshot | null>(null);
  const [status, setStatus] = useState<ConnectionStatus>("CONNECTING");
  const [isLoadingHistory, setIsLoadingHistory] = useState<boolean>(false);
  const [error, setError] = useState<MarketDataError | null>(null);
  const [retryTick, setRetryTick] = useState<number>(0);

  const onLiveCandleRef = useRef(onLiveCandle);
  useEffect(() => {
    onLiveCandleRef.current = onLiveCandle;
  }, [onLiveCandle]);

  const epochRef = useRef(0);
  const retry = useCallback(() => {
    setRetryTick((t) => t + 1);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const instrument = INSTRUMENT_MAP[asset];
    const currentEpoch = ++epochRef.current;
    const isStaleEpoch = () => epochRef.current !== currentEpoch;

    if (!instrument.enabled) {
      const frame = window.requestAnimationFrame(() => {
        if (isStaleEpoch()) return;
        setCandles([]);
        setTicker(null);
        setIsLoadingHistory(false);
        setStatus("OFFLINE");
        setError(getUnconfiguredForexError(asset as ForexInstrumentId));
      });
      return () => window.cancelAnimationFrame(frame);
    }

    const abortController = new AbortController();
    let ws: WebSocket | null = null;
    let reconnectTimer: number | null = null;
    let connectTimeoutTimer: number | null = null;
    let staleWatchdogTimer: number | null = null;
    let tickerFlushTimer: number | null = null;
    let reconnectAttempt = 0;
    let lastDataTimestamp = 0;
    let lastTickerUiFlush = 0;
    let pendingTickerPatch: Partial<MarketTickerSnapshot> | null = null;
    let hasHistoricalData = false;
    let rateLimited = false;

    const clearTimers = () => {
      if (reconnectTimer !== null) {
        window.clearTimeout(reconnectTimer);
        reconnectTimer = null;
      }
      if (connectTimeoutTimer !== null) {
        window.clearTimeout(connectTimeoutTimer);
        connectTimeoutTimer = null;
      }
      if (staleWatchdogTimer !== null) {
        window.clearInterval(staleWatchdogTimer);
        staleWatchdogTimer = null;
      }
      if (tickerFlushTimer !== null) {
        window.clearTimeout(tickerFlushTimer);
        tickerFlushTimer = null;
      }
    };

    const closeSocket = () => {
      if (ws) {
        ws.onopen = null;
        ws.onmessage = null;
        ws.onerror = null;
        ws.onclose = null;
        if (
          ws.readyState === WebSocket.OPEN ||
          ws.readyState === WebSocket.CONNECTING
        ) {
          ws.close(1000, "Cleanup");
        }
        ws = null;
      }
    };

    const flushTicker = () => {
      if (!pendingTickerPatch || isStaleEpoch()) return;
      const patch = pendingTickerPatch;
      pendingTickerPatch = null;
      lastTickerUiFlush = Date.now();
      setTicker((prev) =>
        prev
          ? {
              ...prev,
              ...patch,
              freshness: "realtime",
            }
          : null
      );
    };

    const scheduleTickerFlush = (patch: Partial<MarketTickerSnapshot>) => {
      pendingTickerPatch = { ...(pendingTickerPatch ?? {}), ...patch };
      const elapsed = Date.now() - lastTickerUiFlush;
      if (elapsed >= TICKER_UI_THROTTLE_MS) {
        flushTicker();
      } else if (tickerFlushTimer === null) {
        tickerFlushTimer = window.setTimeout(() => {
          tickerFlushTimer = null;
          flushTicker();
        }, TICKER_UI_THROTTLE_MS - elapsed);
      }
    };

    const openWebSocket = () => {
      if (isStaleEpoch() || abortController.signal.aborted || rateLimited) return;
      if (typeof navigator !== "undefined" && !navigator.onLine) {
        setStatus(hasHistoricalData ? "DELAYED" : "OFFLINE");
        return;
      }

      closeSocket();
      setStatus(reconnectAttempt > 0 ? "RECONNECTING" : "CONNECTING");

      const streamUrl = binancePublicProvider.createStreamUrl(
        instrument.providerSymbol,
        timeframe
      );

      try {
        ws = new WebSocket(streamUrl);
      } catch {
        setStatus(hasHistoricalData ? "DELAYED" : "OFFLINE");
        return;
      }

      connectTimeoutTimer = window.setTimeout(() => {
        if (isStaleEpoch() || !ws) return;
        if (ws.readyState !== WebSocket.OPEN) {
          ws.close();
        }
      }, WS_CONNECT_TIMEOUT_MS);

      ws.onopen = () => {
        if (isStaleEpoch()) {
          closeSocket();
          return;
        }
        if (connectTimeoutTimer !== null) {
          window.clearTimeout(connectTimeoutTimer);
          connectTimeoutTimer = null;
        }
        reconnectAttempt = 0;
        lastDataTimestamp = Date.now();
        setStatus("LIVE");
        setError(null);
      };

      ws.onmessage = (event) => {
        if (isStaleEpoch() || typeof event.data !== "string") return;

        const parsed = parseBinanceStreamMessage(event.data);
        if (!parsed) return;

        lastDataTimestamp = Date.now();
        setStatus((prev) => (prev !== "LIVE" ? "LIVE" : prev));

        if (parsed.type === "kline") {
          // Imperative series update: bypasses React re-render on every tick
          onLiveCandleRef.current?.(parsed.candle);
          scheduleTickerFlush({
            price: parsed.candle.close,
            updatedAt: Date.now(),
          });
        } else if (parsed.type === "ticker") {
          scheduleTickerFlush({
            price: parsed.price,
            changePercent24h: parsed.changePercent24h,
            high24h: parsed.high24h,
            low24h: parsed.low24h,
            volume24h: parsed.volume24h,
            quoteVolume24h: parsed.quoteVolume24h,
            updatedAt: Date.now(),
          });
        }
      };

      ws.onerror = () => {
        // Error triggers onclose; reconnect backoff handles recovery cleanly
      };

      ws.onclose = () => {
        if (connectTimeoutTimer !== null) {
          window.clearTimeout(connectTimeoutTimer);
          connectTimeoutTimer = null;
        }
        if (isStaleEpoch() || abortController.signal.aborted) return;

        if (typeof navigator !== "undefined" && !navigator.onLine) {
          setStatus("OFFLINE");
          return;
        }

        if (reconnectAttempt >= MAX_RECONNECT_ATTEMPTS) {
          setStatus(hasHistoricalData ? "DELAYED" : "OFFLINE");
          setError({
            code: "UNAVAILABLE",
            message:
              "Live stream connection dropped. Showing last fetched candles.",
          });
          return;
        }

        const baseDelay = Math.min(30_000, 1000 * Math.pow(2, reconnectAttempt));
        const jitter = Math.round(Math.random() * 400);
        reconnectAttempt += 1;
        setStatus("RECONNECTING");

        reconnectTimer = window.setTimeout(() => {
          reconnectTimer = null;
          openWebSocket();
        }, baseDelay + jitter);
      };
    };

    const startSession = async () => {
      setIsLoadingHistory(true);
      setError(null);
      setStatus(
        typeof navigator !== "undefined" && !navigator.onLine
          ? "OFFLINE"
          : "CONNECTING"
      );

      try {
        const [history, snapshot] = await Promise.all([
          binancePublicProvider.fetchHistoricalCandles(
            instrument.providerSymbol,
            timeframe,
            320,
            abortController.signal
          ),
          binancePublicProvider.fetchTicker24h(
            asset,
            instrument.providerSymbol,
            abortController.signal
          ),
        ]);

        if (isStaleEpoch()) return;

        hasHistoricalData = history.length > 0;
        setCandles(history);
        setTicker(snapshot);
        setIsLoadingHistory(false);

        if (history.length === 0) {
          setStatus("OFFLINE");
          setError({
            code: "UNAVAILABLE",
            message: "No historical candles returned by provider.",
          });
          return;
        }

        // Stale-data watchdog
        staleWatchdogTimer = window.setInterval(() => {
          if (isStaleEpoch() || lastDataTimestamp === 0) return;
          if (Date.now() - lastDataTimestamp > STALE_DATA_THRESHOLD_MS) {
            setStatus((prev) => (prev === "LIVE" ? "DELAYED" : prev));
            setTicker((prev) =>
              prev ? { ...prev, freshness: "delayed" } : null
            );
          }
        }, 5_000);

        openWebSocket();
      } catch (err) {
        if (isStaleEpoch() || abortController.signal.aborted) return;

        setIsLoadingHistory(false);
        setStatus("OFFLINE");

        if (err instanceof ProviderRequestError) {
          if (err.details.code === "RATE_LIMIT") {
            rateLimited = true;
          }
          setError(err.details);
        } else {
          setError({
            code: "NETWORK",
            message:
              "Unable to load market history. Check connectivity and try again.",
          });
        }
      }
    };

    const handleOnline = () => {
      if (isStaleEpoch()) return;
      reconnectAttempt = 0;
      rateLimited = false;
      if (!hasHistoricalData) {
        startSession();
      } else {
        openWebSocket();
      }
    };

    const handleOffline = () => {
      if (isStaleEpoch()) return;
      clearTimers();
      closeSocket();
      setStatus("OFFLINE");
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    startSession();

    return () => {
      abortController.abort();
      clearTimers();
      closeSocket();
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [asset, timeframe, enabled, retryTick]);

  return {
    candles,
    ticker,
    status,
    isLoadingHistory,
    error,
    retry,
  };
}
