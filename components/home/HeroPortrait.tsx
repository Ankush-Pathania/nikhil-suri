import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Single configurable source path for the hero foreground portrait.
 */
export const HERO_PORTRAIT_SRC = "/images/hero-nikhil-suri.webp";

export interface HeroPortraitProps {
  src?: string;
  alt?: string;
  className?: string;
}

/**
 * Centered monochrome foreground portrait layered in front of the oversized typography.
 */
export function HeroPortrait({
  src = HERO_PORTRAIT_SRC,
  alt = "Nikhil Suri monochrome editorial streetwear portrait",
  className,
}: HeroPortraitProps) {
  return (
    <div className={cn("hero-portrait-layer", className)}>
      <div data-hero-parallax="portrait" className="hero-portrait-parallax">
        <div data-hero-animate="portrait" className="hero-portrait-mask">
          <div data-hero-scroll="portrait" className="relative h-full w-full">
            <Image
              src={src}
              alt={alt}
              fill
              priority
              sizes="(max-width: 767px) 86vw, (max-width: 1023px) 54vw, 44vw"
              data-hero-animate="portrait-img"
              className="object-contain object-bottom grayscale contrast-[1.12] select-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
