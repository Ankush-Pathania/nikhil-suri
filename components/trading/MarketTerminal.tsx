"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AlertTriangle, RefreshCw, WifiOff } from "lucide-react";
import { useMarketData } from "@/hooks/useMarketData";
import {
  formatCompactVolume,
  formatPercent,
  formatPrice,
  formatUtcTime,
  INSTRUMENT_MAP,
} from "@/lib/market-data/instruments";
import type {
  AssetId,
  ConnectionStatus,
  MarketCandle,
  Timeframe,
} from "@/lib/market-data/types";
import { cn } from "@/lib/utils";
import { CandlestickChart, type CandlestickChartHandle } from "./CandlestickChart";
import { ChartControls } from "./ChartControls";

const STATUS_STYLE: Record<
  ConnectionStatus,
  { badge: string; dot: string; label: string }
> = {
  LIVE: {
    badge: "border-success/60 text-success bg-bg",
    dot: "bg-success",
    label: "LIVE",
  },
  CONNECTING: {
    badge: "border-info/60 text-info bg-bg",
    dot: "bg-info",
    label: "CONNECTING",
  },
  RECONNECTING: {
    badge: "border-warning/60 text-warning bg-bg",
    dot: "bg-warning",
    label: "RECONNECTING",
  },
  DELAYED: {
    badge: "border-warning/60 text-warning bg-bg",
    dot: "bg-warning",
    label: "DELAYED",
  },
  OFFLINE: {
    badge: "border-error/70 text-error bg-bg",
    dot: "bg-error",
    label: "OFFLINE",
  },
};

/**
 * Interactive Black & Red Neo-Brutalist Market Terminal.
 * Lazy-initializes chart & live streams when approaching the viewport.
 */
export function MarketTerminal() {
  const terminalRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<CandlestickChartHandle | null>(null);

  const [inViewEnabled, setInViewEnabled] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState<AssetId>("BTC/USDT");
  const [selectedTimeframe, setSelectedTimeframe] = useState<Timeframe>("15m");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isFollowingLive, setIsFollowingLive] = useState(true);

  const instrument = INSTRUMENT_MAP[selectedAsset];

  // Initialize data & chart library only when section approaches viewport
  useEffect(() => {
    const node = terminalRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInViewEnabled(true);
          observer.disconnect();
        }
      },
      { rootMargin: "350px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Forward live WebSocket candles directly to chart API (zero React re-renders)
  const handleLiveCandle = useCallback((candle: MarketCandle) => {
    chartRef.current?.updateLiveCandle(candle);
  }, []);

  const { candles, ticker, status, isLoadingHistory, error, retry } =
    useMarketData({
      asset: selectedAsset,
      timeframe: selectedTimeframe,
      enabled: inViewEnabled,
      onLiveCandle: handleLiveCandle,
    });

  // Sync browser fullscreen state and Escape fallback
  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isFullscreen && !document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };

    document.addEventListener("fullscreenchange", onFullscreenChange);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("fullscreenchange", onFullscreenChange);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isFullscreen]);

  const toggleFullscreen = async () => {
    const el = terminalRef.current;
    if (!el) return;

    try {
      if (!document.fullscreenElement && el.requestFullscreen) {
        await el.requestFullscreen();
        setIsFullscreen(true);
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
        setIsFullscreen(false);
      } else {
        setIsFullscreen((prev) => !prev);
      }
    } catch {
      // Fallback CSS fullscreen overlay when native Fullscreen API is restricted
      setIsFullscreen((prev) => !prev);
    }
  };

  const statusMeta = STATUS_STYLE[status];
  const changePositive = (ticker?.changePercent24h ?? 0) >= 0;

  return (
    <div className="space-y-3">
      <div
        ref={terminalRef}
        data-trading-animate="terminal"
        className={cn(
          "relative flex flex-col border-2 border-border-strong bg-bg-deep",
          isFullscreen && "fixed inset-0 z-50 h-screen w-screen border-0"
        )}
      >
        {/* Market Information Bar */}
        <div
          data-trading-animate="infobar"
          className="flex items-center justify-between gap-6 overflow-x-auto border-b border-border bg-bg px-3 py-3 md:px-4"
        >
          <div className="flex shrink-0 items-center gap-6">
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-text-secondary">
                INSTRUMENT
              </span>
              <span className="font-display text-sm font-bold tracking-tight text-text-primary md:text-base">
                {selectedAsset}
              </span>
            </div>

            <div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-text-secondary">
                LAST PRICE
              </span>
              <span className="font-mono text-sm font-semibold text-text-primary tabular-nums md:text-base">
                {ticker ? formatPrice(ticker.price, instrument.pricePrecision) : "--"}
              </span>
            </div>

            <div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-text-secondary">
                24H CHANGE
              </span>
              <span
                className={cn(
                  "font-mono text-sm font-semibold tabular-nums",
                  ticker
                    ? changePositive
                      ? "text-success"
                      : "text-error"
                    : "text-text-secondary"
                )}
              >
                {ticker ? formatPercent(ticker.changePercent24h) : "--"}
              </span>
            </div>

            <div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-text-secondary">
                24H HIGH
              </span>
              <span className="font-mono text-xs text-text-primary tabular-nums md:text-sm">
                {ticker ? formatPrice(ticker.high24h, instrument.pricePrecision) : "--"}
              </span>
            </div>

            <div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-text-secondary">
                24H LOW
              </span>
              <span className="font-mono text-xs text-text-primary tabular-nums md:text-sm">
                {ticker ? formatPrice(ticker.low24h, instrument.pricePrecision) : "--"}
              </span>
            </div>

            <div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-text-secondary">
                {instrument.volumeLabel}
              </span>
              <span className="font-mono text-xs text-text-primary tabular-nums md:text-sm">
                {ticker ? formatCompactVolume(ticker.volume24h) : "--"}
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-5 border-l border-border pl-5">
            <div className="hidden sm:block">
              <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-text-secondary">
                PROVIDER
              </span>
              <span className="font-mono text-xs text-text-primary">
                {ticker?.provider ?? instrument.providerName}
              </span>
            </div>

            <div className="hidden md:block">
              <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-text-secondary">
                UPDATED
              </span>
              <span className="font-mono text-xs text-text-secondary tabular-nums">
                {formatUtcTime(ticker?.updatedAt)}
              </span>
            </div>

            <div
              role="status"
              aria-live="polite"
              className={cn(
                "inline-flex items-center gap-2 border px-2.5 py-1 font-mono text-[11px] font-semibold tracking-[0.12em]",
                statusMeta.badge
              )}
            >
              <span
                aria-hidden="true"
                className={cn("inline-block h-1.5 w-1.5", statusMeta.dot)}
              />
              <span>{statusMeta.label}</span>
            </div>
          </div>
        </div>

        {/* Controls Bar */}
        <ChartControls
          selectedAsset={selectedAsset}
          selectedTimeframe={selectedTimeframe}
          onSelectAsset={setSelectedAsset}
          onSelectTimeframe={setSelectedTimeframe}
          onResetToLatest={() => chartRef.current?.scrollToLatest()}
          onResetView={() => chartRef.current?.resetView()}
          onZoomIn={() => chartRef.current?.zoomIn()}
          onZoomOut={() => chartRef.current?.zoomOut()}
          onToggleFullscreen={toggleFullscreen}
          isFullscreen={isFullscreen}
          isFollowingLive={isFollowingLive}
        />

        {/* Candlestick Chart Canvas Stage */}
        <div
          data-trading-animate="chart"
          className={cn(
            "relative w-full bg-[#0b0b0b]",
            isFullscreen
              ? "flex-1 min-h-[340px]"
              : "h-[330px] sm:h-[390px] md:h-[430px] lg:h-[510px]"
          )}
        >
          <CandlestickChart
            ref={chartRef}
            candles={candles}
            precision={instrument.pricePrecision}
            enabled={inViewEnabled}
            allowWheelZoom={isFullscreen}
            onFollowingLiveChange={setIsFollowingLive}
          />

          {/* Historical Loading Overlay */}
          {isLoadingHistory && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-bg-deep/85 p-6 text-center">
              <RefreshCw
                className="h-5 w-5 animate-spin text-accent"
                aria-hidden="true"
              />
              <span className="type-mono-label text-text-primary">
                LOADING {selectedAsset} ({selectedTimeframe.toUpperCase()}) HISTORY...
              </span>
            </div>
          )}

          {/* Error / Offline / Empty State Overlay (when no candles are rendered) */}
          {!isLoadingHistory && candles.length === 0 && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 bg-bg-deep/92 p-6 text-center">
              {status === "OFFLINE" ? (
                <WifiOff className="h-6 w-6 text-accent" aria-hidden="true" />
              ) : (
                <AlertTriangle
                  className="h-6 w-6 text-warning"
                  aria-hidden="true"
                />
              )}
              <div className="max-w-md space-y-1.5">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-text-primary">
                  {error ? error.code : "AWAITING MARKET DATA"}
                </p>
                <p className="font-sans text-sm text-text-secondary">
                  {error?.message ??
                    "Scroll into view or retry to load real-time historical candles."}
                </p>
              </div>
              {instrument.enabled && (
                <button
                  type="button"
                  onClick={retry}
                  className="inline-flex items-center gap-2 border-2 border-border-strong bg-accent px-4 py-2 font-display text-xs font-bold uppercase tracking-[0.12em] text-text-inverse transition-brutal hover:bg-text-primary"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Retry Feed</span>
                </button>
              )}
            </div>
          )}

          {/* Non-blocking status notice when historical candles exist but live WS dropped */}
          {!isLoadingHistory && candles.length > 0 && error && (
            <div className="absolute bottom-3 left-3 z-20 flex items-center gap-3 border border-warning/70 bg-bg-deep/95 px-3 py-1.5">
              <span className="font-mono text-[11px] text-warning">
                {error.message}
              </span>
              <button
                type="button"
                onClick={retry}
                className="font-mono text-[11px] font-semibold uppercase text-accent underline underline-offset-2"
              >
                Reconnect
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
