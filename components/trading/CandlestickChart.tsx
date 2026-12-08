"use client";

import {
  useEffect,
  useImperativeHandle,
  useRef,
  type Ref,
} from "react";
import type {
  CandlestickData,
  HistogramData,
  IChartApi,
  ISeriesApi,
  UTCTimestamp,
} from "lightweight-charts";
import { formatCompactVolume, formatPrice } from "@/lib/market-data/instruments";
import type { MarketCandle } from "@/lib/market-data/types";

export interface CandlestickChartHandle {
  updateLiveCandle: (candle: MarketCandle) => void;
  scrollToLatest: () => void;
  resetView: () => void;
  zoomIn: () => void;
  zoomOut: () => void;
}

export interface CandlestickChartProps {
  candles: MarketCandle[];
  precision: number;
  enabled: boolean;
  /** Keep wheel zoom off inline so page scrolling is never hijacked; enabled in fullscreen. */
  allowWheelZoom?: boolean;
  onFollowingLiveChange?: (following: boolean) => void;
  ref?: Ref<CandlestickChartHandle>;
}

function getChartThemePalette() {
  const isLight =
    typeof document !== "undefined" &&
    document.documentElement.dataset.theme === "light";

  return isLight
    ? {
        bg: "#f2f2f2",
        text: "#4a4a4a",
        grid: "rgba(9, 9, 9, 0.08)",
        border: "#d4d4d4",
        crosshair: "#ff2525",
        labelBg: "#090909",
        up: "#16a34a",
        down: "#ff2525",
        volUp: "rgba(22, 163, 74, 0.32)",
        volDown: "rgba(255, 37, 37, 0.34)",
      }
    : {
        bg: "#0b0b0b",
        text: "#a1a1a1",
        grid: "rgba(51, 51, 51, 0.36)",
        border: "#262626",
        crosshair: "#ff2525",
        labelBg: "#171717",
        up: "#22c55e",
        down: "#ff2525",
        volUp: "rgba(34, 197, 94, 0.28)",
        volDown: "rgba(255, 37, 37, 0.34)",
      };
}

function toCandleDatum(c: MarketCandle): CandlestickData<UTCTimestamp> {
  return {
    time: c.time as UTCTimestamp,
    open: c.open,
    high: c.high,
    low: c.low,
    close: c.close,
  };
}

function toVolumeDatum(
  c: MarketCandle,
  volUp: string,
  volDown: string
): HistogramData<UTCTimestamp> {
  return {
    time: c.time as UTCTimestamp,
    value: c.volume,
    color: c.close >= c.open ? volUp : volDown,
  };
}

/**
 * Lazy-loaded TradingView Lightweight Charts v5 candlestick + volume terminal.
 * Updates live ticks imperatively via `ref.updateLiveCandle` with zero React re-renders.
 */
export function CandlestickChart({
  candles,
  precision,
  enabled,
  allowWheelZoom = false,
  onFollowingLiveChange,
  ref,
}: CandlestickChartProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const ohlcvReadoutRef = useRef<HTMLDivElement | null>(null);

  const chartRef = useRef<IChartApi | null>(null);
  const candleSeriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);
  const volumeSeriesRef = useRef<ISeriesApi<"Histogram"> | null>(null);
  const candleLookupRef = useRef<Map<number, MarketCandle>>(new Map());
  const precisionRef = useRef(precision);
  const allowWheelZoomRef = useRef(allowWheelZoom);
  const onFollowingRef = useRef(onFollowingLiveChange);

  useEffect(() => {
    precisionRef.current = precision;
  }, [precision]);

  useEffect(() => {
    allowWheelZoomRef.current = allowWheelZoom;
    chartRef.current?.applyOptions({
      handleScroll: { mouseWheel: allowWheelZoom },
      handleScale: { mouseWheel: allowWheelZoom },
    });
  }, [allowWheelZoom]);

  useEffect(() => {
    onFollowingRef.current = onFollowingLiveChange;
  }, [onFollowingLiveChange]);

  const writeOhlcvReadout = (c: MarketCandle | null) => {
    const el = ohlcvReadoutRef.current;
    if (!el) return;
    if (!c) {
      el.textContent = "O --   H --   L --   C --   VOL --";
      return;
    }
    const p = precisionRef.current;
    el.textContent = `O ${formatPrice(c.open, p)}   H ${formatPrice(
      c.high,
      p
    )}   L ${formatPrice(c.low, p)}   C ${formatPrice(
      c.close,
      p
    )}   VOL ${formatCompactVolume(c.volume)}`;
  };

  useImperativeHandle(
    ref,
    () => ({
      updateLiveCandle(candle: MarketCandle) {
        const candleSeries = candleSeriesRef.current;
        const volumeSeries = volumeSeriesRef.current;
        if (!candleSeries || !volumeSeries) return;

        const palette = getChartThemePalette();
        candleLookupRef.current.set(candle.time, candle);
        candleSeries.update(toCandleDatum(candle));
        volumeSeries.update(
          toVolumeDatum(candle, palette.volUp, palette.volDown)
        );
      },
      scrollToLatest() {
        chartRef.current?.timeScale().scrollToRealTime();
        onFollowingRef.current?.(true);
      },
      resetView() {
        chartRef.current?.timeScale().applyOptions({ barSpacing: 8 });
        chartRef.current?.timeScale().fitContent();
        chartRef.current?.priceScale("right").applyOptions({ autoScale: true });
        onFollowingRef.current?.(true);
      },
      zoomIn() {
        const ts = chartRef.current?.timeScale();
        if (!ts) return;
        const next = Math.min(28, (ts.options().barSpacing ?? 8) * 1.28);
        ts.applyOptions({ barSpacing: next });
      },
      zoomOut() {
        const ts = chartRef.current?.timeScale();
        if (!ts) return;
        const next = Math.max(3, (ts.options().barSpacing ?? 8) * 0.78);
        ts.applyOptions({ barSpacing: next });
      },
    }),
    []
  );

  // Initialize Lightweight Charts lazily when section enters/approaches viewport
  useEffect(() => {
    if (!enabled) return;
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let resizeObserver: ResizeObserver | null = null;
    let themeObserver: MutationObserver | null = null;

    import("lightweight-charts").then((lc) => {
      if (disposed || !containerRef.current) return;

      const palette = getChartThemePalette();
      const rect = containerRef.current.getBoundingClientRect();

      const chart = lc.createChart(containerRef.current, {
        width: Math.max(280, Math.floor(rect.width)),
        height: Math.max(280, Math.floor(rect.height)),
        layout: {
          background: { type: lc.ColorType.Solid, color: palette.bg },
          textColor: palette.text,
          fontFamily: "var(--font-mono), monospace",
          fontSize: 11,
          attributionLogo: false,
        },
        grid: {
          vertLines: { color: palette.grid },
          horzLines: { color: palette.grid },
        },
        crosshair: {
          mode: lc.CrosshairMode.Normal,
          vertLine: {
            color: palette.crosshair,
            width: 1,
            style: 2,
            labelBackgroundColor: palette.crosshair,
          },
          horzLine: {
            color: palette.crosshair,
            width: 1,
            style: 2,
            labelBackgroundColor: palette.labelBg,
          },
        },
        rightPriceScale: {
          borderColor: palette.border,
          scaleMargins: { top: 0.1, bottom: 0.24 },
        },
        timeScale: {
          borderColor: palette.border,
          timeVisible: true,
          secondsVisible: false,
          rightOffset: 6,
          barSpacing: 8,
        },
        handleScroll: {
          mouseWheel: allowWheelZoomRef.current,
          pressedMouseMove: true,
          horzTouchDrag: true,
          // Keep vertical touch swipes free for natural mobile page scrolling
          vertTouchDrag: false,
        },
        handleScale: {
          mouseWheel: allowWheelZoomRef.current,
          pinch: true,
          axisPressedMouseMove: true,
        },
      });

      const candleSeries = chart.addSeries(lc.CandlestickSeries, {
        upColor: palette.up,
        downColor: palette.down,
        borderUpColor: palette.up,
        borderDownColor: palette.down,
        wickUpColor: palette.up,
        wickDownColor: palette.down,
        priceFormat: {
          type: "price",
          precision: precisionRef.current,
          minMove: Math.pow(10, -precisionRef.current),
        },
      });

      const volumeSeries = chart.addSeries(lc.HistogramSeries, {
        priceFormat: { type: "volume" },
        priceScaleId: "",
      });

      chart.priceScale("").applyOptions({
        scaleMargins: { top: 0.78, bottom: 0 },
      });

      chartRef.current = chart;
      candleSeriesRef.current = candleSeries;
      volumeSeriesRef.current = volumeSeries;

      // Apply any already-fetched candles immediately after async import
      if (candles.length > 0) {
        const map = new Map<number, MarketCandle>();
        for (const c of candles) map.set(c.time, c);
        candleLookupRef.current = map;

        candleSeries.setData(candles.map(toCandleDatum));
        volumeSeries.setData(
          candles.map((c) => toVolumeDatum(c, palette.volUp, palette.volDown))
        );
        chart.timeScale().scrollToRealTime();
        writeOhlcvReadout(candles[candles.length - 1] ?? null);
      }

      // Track whether user panned back into historical candles
      chart.timeScale().subscribeVisibleLogicalRangeChange(() => {
        const pos = chart.timeScale().scrollPosition();
        onFollowingRef.current?.(pos >= -2.5);
      });

      // Imperative crosshair OHLCV readout without React state updates
      chart.subscribeCrosshairMove((param) => {
        if (!param.time || typeof param.time !== "number") {
          const latest = Array.from(candleLookupRef.current.values()).pop() ?? null;
          writeOhlcvReadout(latest);
          return;
        }
        const match = candleLookupRef.current.get(param.time) ?? null;
        writeOhlcvReadout(match);
      });

      resizeObserver = new ResizeObserver((entries) => {
        const entry = entries[0];
        if (!entry || !chartRef.current) return;
        const { width, height } = entry.contentRect;
        if (width > 0 && height > 0) {
          chartRef.current.resize(Math.floor(width), Math.floor(height));
        }
      });
      resizeObserver.observe(containerRef.current);

      themeObserver = new MutationObserver(() => {
        if (!chartRef.current || !candleSeriesRef.current) return;
        const nextPalette = getChartThemePalette();
        chartRef.current.applyOptions({
          layout: {
            background: { type: lc.ColorType.Solid, color: nextPalette.bg },
            textColor: nextPalette.text,
          },
          grid: {
            vertLines: { color: nextPalette.grid },
            horzLines: { color: nextPalette.grid },
          },
          rightPriceScale: { borderColor: nextPalette.border },
          timeScale: { borderColor: nextPalette.border },
        });
      });
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"],
      });
    });

    return () => {
      disposed = true;
      resizeObserver?.disconnect();
      themeObserver?.disconnect();
      chartRef.current?.remove();
      chartRef.current = null;
      candleSeriesRef.current = null;
      volumeSeriesRef.current = null;
    };
    // `candles` is synced via the dedicated effect below so chart is never recreated
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);

  // Replace chart data only when historical candles or precision changes
  useEffect(() => {
    const candleSeries = candleSeriesRef.current;
    const volumeSeries = volumeSeriesRef.current;
    const chart = chartRef.current;
    if (!candleSeries || !volumeSeries || !chart) return;

    const palette = getChartThemePalette();
    candleSeries.applyOptions({
      priceFormat: {
        type: "price",
        precision,
        minMove: Math.pow(10, -precision),
      },
    });

    const map = new Map<number, MarketCandle>();
    for (const c of candles) map.set(c.time, c);
    candleLookupRef.current = map;

    if (candles.length === 0) {
      candleSeries.setData([]);
      volumeSeries.setData([]);
      writeOhlcvReadout(null);
      return;
    }

    candleSeries.setData(candles.map(toCandleDatum));
    volumeSeries.setData(
      candles.map((c) => toVolumeDatum(c, palette.volUp, palette.volDown))
    );
    chart.timeScale().scrollToRealTime();
    onFollowingRef.current?.(true);
    writeOhlcvReadout(candles[candles.length - 1] ?? null);
  }, [candles, precision]);

  return (
    <div className="relative h-full w-full">
      <div
        ref={ohlcvReadoutRef}
        aria-live="off"
        className="pointer-events-none absolute left-3 top-2.5 z-10 max-w-[calc(100%-90px)] truncate bg-bg-deep/75 px-2 py-1 font-mono text-[11px] tracking-[0.06em] text-text-secondary tabular-nums"
      >
        O --   H --   L --   C --   VOL --
      </div>

      <div
        ref={containerRef}
        className="h-full w-full touch-pan-y"
        aria-label="Interactive candlestick market chart"
      />
    </div>
  );
}
