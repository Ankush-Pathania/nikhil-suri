import { cn } from "@/lib/utils";

export interface BrandGraphicProps {
  className?: string;
}

/**
 * Original white outline SVG combining an abstract bull silhouette,
 * candlestick geometry, and streetwear engraving linework.
 * Paths carry `data-gangsta-stroke` for GSAP stroke-dashoffset drawing.
 */
export function BrandGraphic({ className }: BrandGraphicProps) {
  return (
    <div data-gangsta-pointer="graphic" className={cn("select-none", className)}>
      <svg
        viewBox="0 0 240 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-auto w-full"
      >
        <path
          data-gangsta-stroke
          d="M36 30 L56 18 L82 48 L120 42 L158 48 L184 18 L204 30 L214 68 L188 106 L176 144 L148 188 L120 202 L92 188 L64 144 L52 106 L26 68 Z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="4 3"
          className="text-text-secondary/50"
        />
        <path
          data-gangsta-stroke
          d="M44 34 C34 56 44 82 72 94 L84 128 L100 176 L120 190 L140 176 L156 128 L168 94 C196 82 206 56 196 34 C186 52 168 64 146 64 L94 64 C72 64 54 52 44 34 Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="miter"
          className="text-text-primary"
        />
        <path
          data-gangsta-stroke
          d="M72 94 L120 112 L168 94 M84 128 L120 144 L156 128 M100 176 L120 162 L140 176"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="miter"
          className="text-text-primary"
        />
        <path
          data-gangsta-stroke
          d="M120 18 V44 M114 44 H126 V74 H114 Z M120 74 V112"
          stroke="currentColor"
          strokeWidth="1.6"
          className="text-text-primary"
        />
        <path
          data-gangsta-stroke
          d="M96 30 V50 M91 50 H101 V66 H91 Z M96 66 V84"
          stroke="currentColor"
          strokeWidth="1.4"
          className="text-accent"
        />
        <path
          data-gangsta-stroke
          d="M144 30 V48 M139 48 H149 V68 H139 Z M144 68 V84"
          stroke="currentColor"
          strokeWidth="1.4"
          className="text-text-primary"
        />
        <path
          data-gangsta-stroke
          d="M66 106 L80 112 M69 116 L82 121 M174 106 L160 112 M171 116 L158 121"
          stroke="currentColor"
          strokeWidth="1.2"
          className="text-text-primary/80"
        />
        <path
          data-gangsta-stroke
          d="M107 182 C107 195 133 195 133 182"
          stroke="currentColor"
          strokeWidth="1.6"
          className="text-accent"
        />
      </svg>
    </div>
  );
}
