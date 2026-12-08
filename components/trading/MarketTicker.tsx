"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import {
  CRYPTO_INSTRUMENTS,
  formatPercent,
  formatPrice,
} from "@/lib/market-data/instruments";
import { fetchCryptoTickerStrip } from "@/lib/market-data/providers";
import type { MarketTickerSnapshot } from "@/lib/market-data/types";
import { cn } from "@/lib/utils";

/**
 * Subtle live market ticker strip beneath the section heading.
 * Displays actual prices from Binance public endpoints, pauses automatically
 * offscreen or when the tab is hidden, and exposes an accessible pause toggle.
 */
export function MarketTicker() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [inViewport, setInViewport] = useState(false);
  const [docVisible, setDocVisible] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const [snapshots, setSnapshots] = useState<MarketTickerSnapshot[]>([]);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setEnabled(true);
          preloadObserver.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        setInViewport(entries.some((e) => e.isIntersecting));
      },
      { threshold: 0 }
    );

    preloadObserver.observe(node);
    visibilityObserver.observe(node);

    const onVisibilityChange = () => setDocVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      preloadObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let active = true;
    const controller = new AbortController();

    const load = async () => {
      if (document.hidden) return;
      try {
        const data = await fetchCryptoTickerStrip(
          CRYPTO_INSTRUMENTS.map((i) => ({
            asset: i.id,
            symbol: i.providerSymbol,
          })),
          controller.signal
        );
        if (!active) return;
        setSnapshots(data);
        setUnavailable(data.length === 0);
      } catch {
        if (!active || controller.signal.aborted) return;
        setUnavailable(true);
      }
    };

    load();
    const intervalId = window.setInterval(load, 30_000);

    return () => {
      active = false;
      controller.abort();
      window.clearInterval(intervalId);
    };
  }, [enabled]);

  const isRunning = inViewport && docVisible && !userPaused;

  return (
    <div
      ref={ref}
      aria-label="Live cryptocurrency market ticker"
      className="relative flex w-full items-center overflow-hidden border-y border-border bg-surface py-2.5"
    >
      <div className="min-w-0 flex-1 overflow-hidden">
        {snapshots.length > 0 ? (
          <div
            style={{ animationPlayState: isRunning ? "running" : "paused" }}
            className="group flex w-max animate-brutal-marquee motion-reduce:animate-none animate-brutal-marquee-pausable [--marquee-duration:28s]"
          >
            {[false, true].map((hidden) => (
              <div
                key={hidden ? "dup" : "primary"}
                aria-hidden={hidden || undefined}
                className="flex shrink-0 items-center gap-8 pr-8"
              >
                {snapshots.map((item) => {
                  const up = item.changePercent24h >= 0;
                  return (
                    <div
                      key={`${hidden ? "d" : "p"}-${item.asset}`}
                      className="inline-flex items-center gap-3 font-mono text-xs tabular-nums"
                    >
                      <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
                      <span className="font-semibold tracking-[0.08em] text-text-primary">
                        {item.asset}
                      </span>
                      <span className="text-text-primary">
                        ${formatPrice(item.price, 2)}
                      </span>
                      <span
                        className={cn(
                          "font-semibold",
                          up ? "text-success" : "text-error"
                        )}
                      >
                        {formatPercent(item.changePercent24h)}
                      </span>
                      <span className="text-[10px] tracking-[0.12em] text-text-secondary">
                        BINANCE 24H
                      </span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-between px-4 font-mono text-[11px] uppercase tracking-[0.12em] text-text-secondary">
            <span>
              {unavailable
                ? "LIVE MARKET TICKER TEMPORARILY UNAVAILABLE"
                : "SYNCING ACTUAL MARKET FEED (BTC/USDT • ETH/USDT • SOL/USDT)..."}
            </span>
            <span className="hidden text-accent sm:inline">BINANCE PUBLIC API</span>
          </div>
        )}
      </div>

      {snapshots.length > 0 && (
        <button
          type="button"
          onClick={() => setUserPaused((p) => !p)}
          aria-pressed={userPaused}
          aria-label={userPaused ? "Resume market ticker" : "Pause market ticker"}
          title={userPaused ? "Resume ticker" : "Pause ticker"}
          className="relative z-10 mr-3 ml-2 inline-flex h-6 w-6 shrink-0 items-center justify-center border border-border bg-bg text-text-secondary transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
        >
          {userPaused ? (
            <Play className="h-3 w-3" aria-hidden="true" />
          ) : (
            <Pause className="h-3 w-3" aria-hidden="true" />
          )}
        </button>
      )}
    </div>
  );
}
