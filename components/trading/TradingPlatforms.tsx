"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { loadGsap, MOTION_CONFIG, prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface PlatformItem {
  id: "binance" | "exness" | "xm" | "mt5" | "bybit";
  index: string;
  name: string;
  tag: string;
  role: string;
  surface: string;
  focus: string;
  summary: string;
}

const PLATFORMS: readonly PlatformItem[] = [
  {
    id: "binance",
    index: "01",
    name: "Binance",
    tag: "CRYPTO SPOT & PERPS",
    role: "DIGITAL LIQUIDITY",
    surface: "SPOT & FUTURES",
    focus: "ORDERBOOK DEPTH & TAPE",
    summary:
      "Primary market venue tracked for major cryptocurrency price discovery, spot depth, and intraday futures volatility.",
  },
  {
    id: "exness",
    index: "02",
    name: "Exness",
    tag: "FX EXECUTION",
    role: "MAJOR CURRENCY PAIRS",
    surface: "RAW SPREAD FEED",
    focus: "INTRADAY SCALPING",
    summary:
      "Low-spread foreign exchange environment used for session-based execution across major USD and cross-currency pairs.",
  },
  {
    id: "xm",
    index: "03",
    name: "XM",
    tag: "MULTI-ASSET BROKER",
    role: "METALS & INDICES",
    surface: "MULTI-MARKET CFD",
    focus: "XAU/USD & INDEX FLOW",
    summary:
      "Multi-asset trading environment referenced for spot gold momentum, commodities, and broader macro instruments.",
  },
  {
    id: "mt5",
    index: "04",
    name: "MetaTrader 5",
    tag: "TERMINAL",
    role: "EXECUTION WORKBENCH",
    surface: "DESKTOP & MOBILE",
    focus: "ORDER ROUTING & RISK",
    summary:
      "Dedicated execution terminal handling fast lot sizing, multi-timeframe price structure, and real-time trade management.",
  },
  {
    id: "bybit",
    index: "05",
    name: "Bybit",
    tag: "DERIVATIVES",
    role: "PERPETUAL CONTRACTS",
    surface: "PERPS ENGINE",
    focus: "HIGH-BETA ALTS & BTC",
    summary:
      "Derivatives exchange monitored for perpetual funding regimes, open-interest shifts, and intraday momentum setups.",
  },
] as const;

function PlatformMark({
  id,
  className = "h-5 w-5",
}: {
  id: PlatformItem["id"];
  className?: string;
}) {
  switch (id) {
    case "binance":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3L16.5 7.5L14 10L12 8L10 10L7.5 7.5L12 3ZM4.5 10.5L7 13L4.5 15.5L2 13L4.5 10.5ZM19.5 10.5L22 13L19.5 15.5L17 13L19.5 10.5ZM12 10.5L14.5 13L12 15.5L9.5 13L12 10.5ZM12 16L14 14L16.5 16.5L12 21L7.5 16.5L10 14L12 16Z"
            fill="currentColor"
          />
        </svg>
      );
    case "exness":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 6H19.5V9H7.5V10.75H15.5V13.25H7.5V15H19.5V18H4V6Z"
            fill="currentColor"
          />
        </svg>
      );
    case "xm":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M2.5 6H5.4L8 10L10.6 6H13.5L9.5 12L13.7 18H10.8L8 13.7L5.2 18H2.3L6.5 12L2.5 6ZM14.5 6H17.1L19 10.4L20.9 6H23.5V18H21.3V10.5L19.6 14.2H18.4L16.7 10.5V18H14.5V6Z"
            fill="currentColor"
          />
        </svg>
      );
    case "mt5":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="9" width="3" height="9" stroke="currentColor" strokeWidth="1.5" />
          <line x1="5.5" y1="5" x2="5.5" y2="9" stroke="currentColor" strokeWidth="1.5" />
          <rect x="10.5" y="5" width="3" height="10" fill="currentColor" />
          <line x1="12" y1="15" x2="12" y2="19" stroke="currentColor" strokeWidth="1.5" />
          <rect x="17" y="7" width="3" height="11" stroke="currentColor" strokeWidth="1.5" />
          <line x1="18.5" y1="4" x2="18.5" y2="7" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case "bybit":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 5H13.5C15.9853 5 18 7.01472 18 9.5C18 10.7426 17.4963 11.8676 16.682 12.682C17.8076 13.4033 18.5 14.6649 18.5 16.1C18.5 18.3091 16.7091 20 14.5 20H4V5ZM7.5 11H13C13.8284 11 14.5 10.3284 14.5 9.5C14.5 8.67157 13.8284 8 13 8H7.5V11ZM7.5 17H13.5C14.3284 17 15 16.3284 15 15.5C15 14.6716 14.3284 14 13.5 14H7.5V17Z"
            fill="currentColor"
          />
          <rect x="19" y="5" width="2" height="5" fill="#ff2525" />
        </svg>
      );
  }
}

/**
 * Editorial monochrome Execution & Charting Environment showcase:
 * Asymmetric interactive 12-column hardware/terminal dock uniting a
 * reactive Active Environment Dossier on the left with 5 tactile index blades
 * on the right (no implied partnerships or endorsements).
 */
export function TradingPlatforms() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const spotlightBodyRef = useRef<HTMLDivElement | null>(null);
  const [activeId, setActiveId] = useState<PlatformItem["id"]>("binance");
  const prevIdRef = useRef<PlatformItem["id"]>("binance");

  const activePlatform =
    PLATFORMS.find((p) => p.id === activeId) ?? PLATFORMS[0];

  useEffect(() => {
    if (prevIdRef.current === activeId) return;
    prevIdRef.current = activeId;
    if (prefersReducedMotion() || !spotlightBodyRef.current) return;

    loadGsap().then(({ gsap }) => {
      if (!spotlightBodyRef.current) return;
      gsap.fromTo(
        spotlightBodyRef.current,
        { opacity: 0.35, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.32,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    });
  }, [activeId]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    let cancelled = false;
    let revertFn: (() => void) | undefined;

    loadGsap().then(({ gsap }) => {
      if (cancelled || !rootRef.current) return;

      const ctx = gsap.context(() => {
        const divider = root.querySelector<HTMLElement>("[data-platform-divider]");
        const spotlight = root.querySelector<HTMLElement>("[data-platform-spotlight]");
        const blades = root.querySelectorAll<HTMLElement>("[data-platform-blade]");
        const icons = root.querySelectorAll<HTMLElement>("[data-platform-icon]");

        const tl = gsap.timeline({
          defaults: { ease: MOTION_CONFIG.ease.primary },
          scrollTrigger: {
            trigger: root,
            start: MOTION_CONFIG.scrollTrigger.start,
            once: true,
          },
        });

        if (divider) {
          tl.fromTo(
            divider,
            { scaleX: 0, transformOrigin: "left center" },
            { scaleX: 1, duration: 0.75, clearProps: "transform" },
            0
          );
        }

        if (spotlight) {
          tl.fromTo(
            spotlight,
            { clipPath: "inset(0% 100% 0% 0%)", opacity: 0.5 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              duration: 0.85,
              clearProps: "clipPath,opacity",
            },
            0.08
          );
        }

        if (blades.length > 0) {
          tl.fromTo(
            blades,
            { x: 32, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.65,
              stagger: MOTION_CONFIG.stagger.tight,
              clearProps: "transform,opacity",
            },
            0.14
          );
        }

        if (icons.length > 0) {
          tl.fromTo(
            icons,
            { scale: 0.75, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.45,
              stagger: MOTION_CONFIG.stagger.tight,
              ease: MOTION_CONFIG.ease.secondary,
              clearProps: "transform,opacity",
            },
            0.22
          );
        }
      }, root);

      revertFn = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      revertFn?.();
    };
  }, []);

  return (
    <div ref={rootRef} className="space-y-5">
      {/* Header Strip */}
      <div className="relative">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3">
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 bg-accent" aria-hidden="true" />
            <span className="type-mono-label text-text-primary">
              EXECUTION &amp; CHARTING ENVIRONMENT
            </span>
          </div>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-text-muted">
            WORKFLOW STACK — NO AFFILIATION OR ENDORSEMENT IMPLIED
          </span>
        </div>
        <div
          aria-hidden="true"
          data-platform-divider
          className="h-px w-full origin-left bg-border"
        />
      </div>

      {/* Asymmetric 12-Column Interactive Environment Dock */}
      <div className="grid grid-cols-1 overflow-hidden border border-border bg-bg lg:grid-cols-12">
        {/* Left Wing (5 cols): Active Platform Dossier */}
        <div
          data-platform-spotlight
          className="relative flex flex-col justify-between gap-8 overflow-hidden border-b border-border bg-surface p-6 md:p-8 lg:col-span-5 lg:border-b-0 lg:border-r"
        >
          {/* Subtle Architectural Micro-Grid + Red Corner Rim Glow */}
          <div
            aria-hidden="true"
            className="bg-brutal-grid pointer-events-none absolute inset-0 opacity-35"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-accent/12 blur-3xl"
          />

          {/* Top Dossier Telemetry */}
          <div className="relative z-10 flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 border border-border bg-bg px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-text-primary">
              <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
              ACTIVE STACK // {activePlatform.index}
            </span>
            <span className="font-mono text-[10px] tracking-[0.14em] text-text-muted">
              {activePlatform.index} OF 0{PLATFORMS.length}
            </span>
          </div>

          {/* Animated Body on Platform Switch */}
          <div
            ref={spotlightBodyRef}
            className="relative z-10 flex flex-col justify-between gap-7"
          >
            <div className="flex items-end justify-between gap-4">
              <div className="flex h-14 w-14 items-center justify-center border border-accent/50 bg-bg text-text-primary shadow-[3px_3px_0_0_var(--color-accent)]">
                <PlatformMark id={activePlatform.id} className="h-7 w-7" />
              </div>

              <span
                aria-hidden="true"
                className="font-hero text-6xl leading-[0.8] tracking-tight text-text-muted/20 select-none md:text-7xl"
              >
                {activePlatform.index}
              </span>
            </div>

            <div className="space-y-2.5">
              <span className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-accent">
                {activePlatform.tag}
              </span>
              <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-text-primary md:text-3xl">
                {activePlatform.name}
              </h3>
              <p className="font-sans text-sm leading-relaxed text-text-secondary">
                {activePlatform.summary}
              </p>
            </div>

            {/* Technical Spec Mini-Grid */}
            <dl className="grid grid-cols-2 gap-px border border-border bg-border">
              <div className="bg-bg px-3.5 py-2.5">
                <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-text-muted">
                  INTERFACE
                </dt>
                <dd className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-text-primary">
                  {activePlatform.surface}
                </dd>
              </div>
              <div className="bg-bg px-3.5 py-2.5">
                <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-text-muted">
                  PRIMARY USE
                </dt>
                <dd className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-text-primary">
                  {activePlatform.focus}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Right Wing (7 cols): Interactive Architectural Stack Blades */}
        <ul
          aria-label="Trading platforms used"
          className="flex flex-col divide-y divide-border bg-bg lg:col-span-7"
        >
          {PLATFORMS.map((platform) => {
            const isActive = platform.id === activeId;
            return (
              <li key={platform.id} data-platform-blade className="flex-1">
                <button
                  type="button"
                  onMouseEnter={() => setActiveId(platform.id)}
                  onFocus={() => setActiveId(platform.id)}
                  onClick={() => setActiveId(platform.id)}
                  aria-pressed={isActive}
                  className={cn(
                    "group relative flex h-full w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-200 md:px-7 md:py-5",
                    "focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-[-2px]",
                    isActive ? "bg-surface/85" : "bg-bg hover:bg-surface/50"
                  )}
                >
                  {/* Vertical Left Laser Sweep Indicator */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-y-0 left-0 w-[3px] origin-top bg-accent transition-transform duration-300 ease-out",
                      isActive ? "scale-y-100" : "scale-y-0 group-hover:scale-y-100"
                    )}
                  />

                  <div className="flex min-w-0 items-center gap-4 md:gap-5">
                    <span
                      className={cn(
                        "font-mono text-[11px] font-semibold tabular-nums tracking-[0.14em] transition-colors",
                        isActive ? "text-accent" : "text-text-muted group-hover:text-text-secondary"
                      )}
                    >
                      {platform.index}
                    </span>

                    <div
                      data-platform-icon
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center border transition-colors duration-200",
                        isActive
                          ? "border-accent bg-accent/10 text-text-primary"
                          : "border-border bg-surface text-text-secondary group-hover:border-border-strong group-hover:text-text-primary"
                      )}
                    >
                      <PlatformMark id={platform.id} className="h-5 w-5" />
                    </div>

                    <div className="min-w-0">
                      <span
                        className={cn(
                          "block font-display text-base font-bold uppercase tracking-tight transition-transform duration-200 md:text-lg",
                          isActive
                            ? "translate-x-1 text-text-primary"
                            : "text-text-secondary group-hover:translate-x-1 group-hover:text-text-primary"
                        )}
                      >
                        {platform.name}
                      </span>
                      <span className="block truncate font-mono text-[10px] tracking-[0.13em] text-text-muted">
                        {platform.tag} {"//"} {platform.role}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <span
                      className={cn(
                        "hidden border px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] transition-colors sm:inline-block",
                        isActive
                          ? "border-accent/60 text-accent"
                          : "border-border text-text-muted"
                      )}
                    >
                      {platform.surface}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className={cn(
                        "h-4 w-4 transition-all duration-200",
                        isActive
                          ? "translate-x-0.5 -translate-y-0.5 text-accent"
                          : "text-text-muted opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-text-primary group-hover:opacity-100"
                      )}
                    />
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
