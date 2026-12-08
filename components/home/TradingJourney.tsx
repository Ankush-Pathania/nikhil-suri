import { Container } from "@/components/layout/Container";
import {
  MarketTerminal,
  MarketTicker,
  TradingPlatforms,
} from "@/components/trading";
import { TradingJourneyMotion } from "./TradingJourneyMotion";
import "./trading-journey.css";

/**
 * Trading Journey section (#trading) uniting:
 * A. Editorial introduction + live market ticker
 * B. Interactive TradingView Lightweight Charts market terminal
 * C. Monochrome trading platforms strip
 */
export function TradingJourney() {
  return (
    <TradingJourneyMotion className="trading-root section-space">
      <div aria-hidden="true" className="trading-grid-backdrop" />

      <Container className="relative z-10 space-y-12 md:space-y-16 lg:space-y-20">
        {/* A. Editorial Section Introduction */}
        <header className="space-y-8">
          <div className="relative">
            <div
              data-trading-animate="label"
              className="flex flex-wrap items-center justify-between gap-3 pb-3"
            >
              <span className="type-mono-label text-text-primary">
                [ <span className="text-accent">03</span> — THE TRADING JOURNEY ]
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-secondary">
                LIVE MARKET TERMINAL // CRYPTO &amp; FX
              </span>
            </div>
            <div
              aria-hidden="true"
              data-trading-animate="divider"
              className="h-px w-full origin-left bg-border"
            />
          </div>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h2 id="trading-heading" className="trading-headline">
              <span className="trading-headline-mask">
                <span
                  data-trading-animate="headline-left"
                  className="block text-text-primary"
                >
                  THE MARKET
                </span>
              </span>
              <span className="trading-headline-mask">
                <span
                  data-trading-animate="headline-right"
                  className="block text-accent"
                >
                  NEVER SLEEPS.
                </span>
              </span>
            </h2>

            <p
              data-trading-animate="subtitle"
              className="max-w-sm font-sans text-base leading-relaxed text-text-secondary md:text-lg lg:pb-2"
            >
              Every candle tells a story. Mine started in{" "}
              <span className="font-semibold text-text-primary">2023</span>.
            </p>
          </div>

          <div data-trading-animate="ticker">
            <MarketTicker />
          </div>
        </header>

        {/* B. Interactive Live Market Terminal */}
        <div>
          <MarketTerminal />
        </div>

        {/* C. Trading Platforms Showcase */}
        <div>
          <TradingPlatforms />
        </div>
      </Container>
    </TradingJourneyMotion>
  );
}
