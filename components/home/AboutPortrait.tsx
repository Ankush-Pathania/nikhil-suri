import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Single configurable source path for the About section portrait.
 */
export const ABOUT_PORTRAIT_SRC =
  "/images/TRADING × CULTURE × ENTREPRENEURSHIP.webp";

export interface AboutPortraitProps {
  src?: string;
  alt?: string;
  className?: string;
}

/**
 * Editorial monochrome portrait positioned behind the abstract red graphic.
 */
export function AboutPortrait({
  src = ABOUT_PORTRAIT_SRC,
  alt = "Nikhil Suri monochrome editorial studio portrait",
  className,
}: AboutPortraitProps) {
  return (
    <div data-about-parallax="portrait" className={cn("about-portrait-frame", className)}>
      <div data-about-animate="portrait-mask" className="about-portrait-inner">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 767px) 78vw, (max-width: 1199px) 380px, 530px"
          data-about-animate="portrait-img"
          className="object-cover object-top grayscale contrast-[1.16] brightness-[0.94] select-none"
        />
      </div>
    </div>
  );
}
