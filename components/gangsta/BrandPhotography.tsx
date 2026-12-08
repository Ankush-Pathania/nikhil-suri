"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { BrandCategory } from "@/lib/gangsta-data";
import { cn } from "@/lib/utils";

export interface LeftBrandPhotoProps {
  src: string;
  alt?: string;
  className?: string;
}

export function LeftBrandPhoto({
  src,
  alt = "Nikhil Suri editorial monochrome streetwear campaign portrait",
  className,
}: LeftBrandPhotoProps) {
  return (
    <div data-gangsta-parallax="left-photo" className={cn("gangsta-left-photo", className)}>
      <div data-gangsta-pointer="left-photo" className="h-full w-full">
        <figure
          data-gangsta-animate="left-photo"
          className="relative h-full w-full overflow-hidden border border-border bg-surface"
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 767px) 46vw, (max-width: 1023px) 46vw, 31vw"
            data-gangsta-animate="left-img"
            className="object-cover object-top grayscale contrast-[1.15] brightness-[0.9] select-none"
          />
          <div
            aria-hidden="true"
            className="bg-brutal-grain pointer-events-none absolute inset-0 opacity-55"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
          />
          <figcaption className="pointer-events-none absolute bottom-3 left-3 z-10 border border-white/15 bg-black/75 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/85">
            01 // FIELD ARCHIVE
          </figcaption>
        </figure>
      </div>
    </div>
  );
}

export interface RightBrandPhotoProps {
  category: BrandCategory;
  className?: string;
}

export function RightBrandPhoto({
  category,
  className,
}: RightBrandPhotoProps) {
  const [maskTransition, setMaskTransition] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setMaskTransition(true));
    const timer = window.setTimeout(() => setMaskTransition(false), 320);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [category.id]);

  return (
    <div data-gangsta-parallax="right-photo" className={cn("gangsta-right-photo", className)}>
      <div data-gangsta-pointer="right-photo" className="h-full w-full">
        <figure
          data-gangsta-animate="right-photo"
          className="relative h-full w-full overflow-hidden border border-border bg-surface"
        >
          <Image
            src={category.imageSrc}
            alt={category.imageAlt}
            fill
            sizes="(max-width: 767px) 46vw, (max-width: 1023px) 46vw, 31vw"
            data-gangsta-animate="right-img"
            className={cn(
              "object-cover transition-all duration-500 ease-[var(--ease-standard)] select-none",
              category.imageFilterClass,
              category.imagePositionClass,
              maskTransition ? "opacity-80 scale-[1.04]" : "opacity-100"
            )}
          />
          <div
            aria-hidden="true"
            className="bg-brutal-grain pointer-events-none absolute inset-0 opacity-55"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
          />
          <figcaption className="pointer-events-none absolute bottom-3 left-3 z-10 border border-white/15 bg-black/75 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/85">
            {category.index} {"//"} {category.label}
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
