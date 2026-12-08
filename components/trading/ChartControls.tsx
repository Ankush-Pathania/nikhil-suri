"use client";

import {
  LocateFixed,
  Maximize2,
  Minimize2,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import {
  CRYPTO_INSTRUMENTS,
  FOREX_INSTRUMENTS,
  TIMEFRAMES,
} from "@/lib/market-data/instruments";
import type { AssetId, Timeframe } from "@/lib/market-data/types";
import { cn } from "@/lib/utils";

export interface ChartControlsProps {
  selectedAsset: AssetId;
  selectedTimeframe: Timeframe;
  onSelectAsset: (asset: AssetId) => void;
  onSelectTimeframe: (tf: Timeframe) => void;
  onResetToLatest: () => void;
  onResetView: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onToggleFullscreen: () => void;
  isFullscreen: boolean;
  isFollowingLive: boolean;
}

/**
 * Sharp Neo-Brutalist terminal toolbar for asset selection, timeframe switching,
 * return-to-live navigation, and fullscreen control.
 */
export function ChartControls({
  selectedAsset,
  selectedTimeframe,
  onSelectAsset,
  onSelectTimeframe,
  onResetToLatest,
  onResetView,
  onZoomIn,
  onZoomOut,
  onToggleFullscreen,
  isFullscreen,
  isFollowingLive,
}: ChartControlsProps) {
  return (
    <div className="flex flex-col gap-3 border-b border-border bg-surface px-3 py-3 md:px-4 lg:flex-row lg:items-center lg:justify-between">
      {/* Asset Selector: Live Crypto + Disabled Forex/Metals Architecture */}
      <div data-trading-animate="control-group" className="flex flex-wrap items-center gap-2">
        <span className="type-mono-label mr-1 text-text-secondary">PAIR</span>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Cryptocurrency pairs">
          {CRYPTO_INSTRUMENTS.map((inst) => {
            const active = selectedAsset === inst.id;
            return (
              <button
                key={inst.id}
                type="button"
                aria-pressed={active}
                onClick={() => onSelectAsset(inst.id)}
                className={cn(
                  "px-2.5 py-1.5 font-mono text-xs font-medium tracking-[0.08em] transition-brutal border",
                  active
                    ? "border-accent bg-accent text-text-inverse font-semibold"
                    : "border-border bg-bg text-text-primary hover:border-border-strong"
                )}
              >
                {inst.label}
              </button>
            );
          })}
        </div>

        <span
          aria-hidden="true"
          className="mx-1 hidden h-4 w-px bg-border sm:inline-block"
        />

        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Forex and metals instruments (unconfigured)"
        >
          {FOREX_INSTRUMENTS.map((inst) => (
            <button
              key={inst.id}
              type="button"
              disabled
              title={inst.disabledReason}
              aria-label={`${inst.label} — ${inst.disabledReason}`}
              className="cursor-not-allowed border border-border/60 bg-bg/50 px-2 py-1.5 font-mono text-[11px] tracking-[0.06em] text-text-muted opacity-70"
            >
              {inst.label}
              <span className="ml-1.5 text-[9px] text-accent">API</span>
            </button>
          ))}
        </div>
      </div>

      {/* Timeframes & Viewport Actions */}
      <div
        data-trading-animate="control-group"
        className="flex flex-wrap items-center justify-between gap-2 lg:justify-end"
      >
        <div
          className="flex items-center border border-border bg-bg"
          role="group"
          aria-label="Chart timeframe"
        >
          {TIMEFRAMES.map((tf) => {
            const active = selectedTimeframe === tf.value;
            return (
              <button
                key={tf.value}
                type="button"
                aria-pressed={active}
                onClick={() => onSelectTimeframe(tf.value)}
                className={cn(
                  "px-2.5 py-1.5 font-mono text-xs tracking-[0.08em] transition-colors border-r border-border last:border-r-0",
                  active
                    ? "bg-text-primary text-text-inverse font-semibold"
                    : "text-text-secondary hover:bg-surface-elevated hover:text-text-primary"
                )}
              >
                {tf.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <div className="flex items-center border border-border bg-bg" role="group" aria-label="Chart zoom">
            <button
              type="button"
              onClick={onZoomOut}
              aria-label="Zoom out chart"
              title="Zoom out"
              className="inline-flex h-8 w-8 items-center justify-center border-r border-border text-text-secondary transition-colors hover:bg-surface-elevated hover:text-text-primary"
            >
              <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onZoomIn}
              aria-label="Zoom in chart"
              title="Zoom in"
              className="inline-flex h-8 w-8 items-center justify-center text-text-secondary transition-colors hover:bg-surface-elevated hover:text-text-primary"
            >
              <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={onResetToLatest}
            title="Scroll to latest candle"
            className={cn(
              "inline-flex items-center gap-1.5 border px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-brutal",
              !isFollowingLive
                ? "border-accent bg-accent text-text-inverse font-semibold"
                : "border-border bg-bg text-text-secondary hover:border-border-strong hover:text-text-primary"
            )}
          >
            <LocateFixed className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Live</span>
          </button>

          <button
            type="button"
            onClick={onResetView}
            aria-label="Reset chart scale and fit candles"
            title="Fit candles"
            className="inline-flex h-8 w-8 items-center justify-center border border-border bg-bg text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? "Exit fullscreen chart" : "Enter fullscreen chart"}
            aria-pressed={isFullscreen}
            title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
            className="inline-flex h-8 w-8 items-center justify-center border border-border bg-bg text-text-secondary transition-colors hover:border-accent hover:text-accent"
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
