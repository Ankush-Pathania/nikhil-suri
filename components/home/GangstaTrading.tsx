import {
  BrandMotion,
  BrandTypography,
  GangstaShowcaseClient,
} from "@/components/gangsta";
import "./gangsta-trading.css";

/**
 * Gangsta Trading Brand Showcase (#ventures).
 * Asymmetric underground streetwear editorial spread blending seamlessly
 * into the deep black page canvas.
 */
export function GangstaTrading() {
  const isDevelopment = process.env.NODE_ENV !== "production";

  return (
    <BrandMotion className="gangsta-root">
      <div className="gangsta-container">
        {/* Internal Editorial Section Bar */}
        <div data-gangsta-animate="topbar" className="gangsta-topbar">
          <span className="font-display text-xs font-bold uppercase tracking-[0.22em] text-text-primary">
            GANGSTA
          </span>

          <span aria-hidden="true" className="gangsta-topbar-line" />

          <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] whitespace-nowrap text-text-secondary sm:text-[10.5px] sm:tracking-[0.18em] md:text-[11px]">
            INDEPENDENT TRADING CULTURE
          </span>
        </div>

        <GangstaShowcaseClient
          isDevelopment={isDevelopment}
          wordmarkSlot={<BrandTypography />}
        />
      </div>
    </BrandMotion>
  );
}
