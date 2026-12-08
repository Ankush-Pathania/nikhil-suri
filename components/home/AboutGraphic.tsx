import { cn } from "@/lib/utils";

export interface AboutGraphicProps {
  className?: string;
}

/**
 * Custom 4-shape pinched abstract streetwear graphic overlapping the left edge
 * of the About portrait. Each path carries `data-about-shape` for coordinated
 * GSAP Stage 03 reveal choreography.
 */
export function AboutGraphic({ className }: AboutGraphicProps) {
  return (
    <svg
      viewBox="0 0 400 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("h-auto w-full text-accent select-none", className)}
    >
      {/* Shape 0: Upper-left horizontal wing tapering into the pinched center */}
      <path
        data-about-shape="0"
        fill="currentColor"
        d="M24 2 H214 C236 2 246 18 252 46 C257 74 261 104 266 124 C252 128 228 128 194 128 H24 C10 128 0 118 0 104 V26 C0 12 10 2 24 2 Z"
      />

      {/* Shape 1: Upper-right organic blade sweeping outward from the pinch */}
      <path
        data-about-shape="1"
        fill="currentColor"
        d="M266 124 C272 94 298 54 328 24 C346 6 364 0 380 2 C394 4 400 14 400 30 C400 56 382 88 352 108 C326 125 294 130 266 124 Z"
      />

      {/* Shape 2: Lower-left diagonal wedge with sharp corner and flat base */}
      <path
        data-about-shape="2"
        fill="currentColor"
        d="M264 136 C264 176 254 226 238 256 C228 274 214 278 192 278 H10 C3 278 0 274 5 268 C52 222 146 170 236 138 C248 134 258 134 264 136 Z"
      />

      {/* Shape 3: Lower-right heavy rounded block anchored at the pinch */}
      <path
        data-about-shape="3"
        fill="currentColor"
        d="M268 136 C288 132 326 132 368 134 C388 135 400 147 400 168 V248 C400 267 386 278 366 278 H296 C278 278 266 266 266 246 C266 212 266 164 268 136 Z"
      />
    </svg>
  );
}
