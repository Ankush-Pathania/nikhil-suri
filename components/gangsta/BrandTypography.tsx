import { cn } from "@/lib/utils";

export interface BrandTypographyProps {
  className?: string;
}

/**
 * Oversized staircase streetwear display wordmark (`GANGSTA` top-left,
 * `TRADING.` offset-right red) placed cleanly in its own dedicated anchor band.
 */
export function BrandTypography({ className }: BrandTypographyProps) {
  return (
    <div className={cn("gangsta-wordmark-layer", className)}>
      <h2 id="gangsta-heading" className="gangsta-wordmark">
        <span className="gangsta-wordmark-mask">
          <span
            data-gangsta-animate="word-gangsta"
            className="block"
          >
            <span
              data-gangsta-scroll="word-gangsta"
              className="block text-text-primary"
            >
              GANGSTA
            </span>
          </span>
        </span>

        <span className="gangsta-wordmark-mask gangsta-wordmark-line-right">
          <span
            data-gangsta-animate="word-trading"
            className="block"
          >
            <span
              data-gangsta-scroll="word-trading"
              className="block text-accent"
            >
              TRADING.
            </span>
          </span>
        </span>
      </h2>
    </div>
  );
}
