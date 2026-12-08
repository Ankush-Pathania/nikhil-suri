import { Header } from "@/components/layout/Header";
import { HeroMotion } from "./HeroMotion";
import { HeroPortrait } from "./HeroPortrait";
import "./hero.css";

const IDENTITY_LINES = [
  "Trader",
  "Entrepreneur",
  "Creator",
  "Risk Taker",
] as const;

const PERSONAL_STATEMENT =
  "I trade the markets, create opportunities, and build brands. My ambition goes beyond the charts.";

export interface HeroProps {
  portraitSrc?: string;
}

/**
 * Full-viewport editorial cover Hero matching the Black & Red Neo-Brutalist composition.
 * Stacking order:
 *  - Layer 0: Pure black background (.hero-root)
 *  - Layer 1: Massive condensed red NIKHIL SURI H1 (.hero-name-layer, z-10)
 *  - Layer 2: Monochrome foreground portrait (.hero-portrait-layer, z-20)
 *  - Layer 3: Top-left identity & top-right philosophy (.hero-identity / .hero-statement, z-30)
 *  - Layer 4: Transparent header & controls (Header, z-40)
 */
export function Hero({ portraitSrc }: HeroProps) {
  return (
    <HeroMotion className="hero-root">
      {/* Layer 4: Transparent Editorial Header */}
      <Header />

      {/* Layer 3: Top-Left Identity */}
      <div data-hero-scroll="identity" className="hero-identity">
        <div data-hero-parallax="identity">
          {IDENTITY_LINES.map((line) => (
            <span key={line} className="block overflow-hidden">
              <span data-hero-animate="identity-line" className="block">
                {line}
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Layer 3: Top-Right Personal Statement */}
      <div data-hero-scroll="statement" className="hero-statement">
        <div data-hero-parallax="statement">
          <p data-hero-animate="statement" className="m-0">
            {PERSONAL_STATEMENT}
          </p>
        </div>
      </div>

      {/* Layer 1: Oversized Condensed Red Typography with opposing kinetic split masks */}
      <div className="hero-name-layer">
        <div data-hero-parallax="name" className="hero-name-parallax">
          <div data-hero-animate="name" className="w-full">
            <h1 className="hero-name" aria-label="Nikhil Suri">
              <span className="inline-block overflow-hidden py-[0.14em] -my-[0.14em] align-top">
                <span data-hero-animate="word-nikhil" className="block">
                  <span data-hero-scroll="word-nikhil" className="block">
                    NIKHIL
                  </span>
                </span>
              </span>
              <span className="hero-name-space" aria-hidden="true">
                {" "}
              </span>
              <span className="inline-block overflow-hidden py-[0.14em] -my-[0.14em] align-top">
                <span data-hero-animate="word-suri" className="block">
                  <span data-hero-scroll="word-suri" className="block">
                    SURI
                  </span>
                </span>
              </span>
            </h1>
          </div>
        </div>
      </div>

      {/* Layer 2: Centered Monochrome Portrait overlapping Typography */}
      <HeroPortrait src={portraitSrc} />

      {/* Bottom Edge Merge: smoothly dissolves portrait waist & arms into next section */}
      <div className="hero-bottom-fade" aria-hidden="true" />
    </HeroMotion>
  );
}
