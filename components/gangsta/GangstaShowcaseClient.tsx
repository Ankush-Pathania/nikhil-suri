"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { MagneticWrap } from "@/components/motion";
import { loadGsap, prefersReducedMotion } from "@/lib/motion";
import {
  GANGSTA_ASSETS,
  GANGSTA_CATEGORIES,
  GANGSTA_INTRO,
  GANGSTA_SOCIAL_LINKS,
  type BrandCategoryId,
} from "@/lib/gangsta-data";
import { BrandGraphic } from "./BrandGraphic";
import { BrandNavigation } from "./BrandNavigation";
import { LeftBrandPhoto, RightBrandPhoto } from "./BrandPhotography";

export interface GangstaShowcaseClientProps {
  /** Server-rendered oversized wordmark passed cleanly as a slot. */
  wordmarkSlot: ReactNode;
  isDevelopment: boolean;
}

/**
 * Interactive center/right coordinator for Gangsta Trading:
 * Clean 12-column editorial campaign grid (two portraits framing the manifesto,
 * 4-pillar nav tabs, and active readout) above a dedicated full-width staircase
 * poster finale (`GANGSTA / TRADING.` + vector bull mark).
 */
export function GangstaShowcaseClient({
  wordmarkSlot,
  isDevelopment,
}: GangstaShowcaseClientProps) {
  const [activeId, setActiveId] = useState<BrandCategoryId>("markets");
  const panelRef = useRef<HTMLDivElement | null>(null);
  const prevIdRef = useRef<BrandCategoryId>("markets");

  useEffect(() => {
    if (prevIdRef.current === activeId) return;
    prevIdRef.current = activeId;
    if (prefersReducedMotion() || !panelRef.current) return;

    loadGsap().then(({ gsap }) => {
      if (!panelRef.current) return;
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.34,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    });
  }, [activeId]);

  const activeCategory =
    GANGSTA_CATEGORIES.find((c) => c.id === activeId) ?? GANGSTA_CATEGORIES[0];

  const activeSocials = GANGSTA_SOCIAL_LINKS.filter((s) => Boolean(s.href));
  const primarySocial = activeSocials[0] ?? null;

  return (
    <div className="gangsta-stage">
      {/* Upper 12-Column Editorial Campaign Spread */}
      <div className="gangsta-grid">
        {/* Left Brutalist Portrait (4 cols on desktop) */}
        <LeftBrandPhoto src={GANGSTA_ASSETS.leftPortrait} />

        {/* Center Editorial Column: Manifesto, Vertical Tabs, Active Pillar Readout, CTA */}
        <div className="gangsta-center-col">
          <div className="gangsta-center-nav">
            <BrandNavigation
              categories={GANGSTA_CATEGORIES}
              activeId={activeId}
              onSelect={setActiveId}
            />
          </div>

          <div
            data-gangsta-animate="intro"
            className="gangsta-intro-block flex flex-col gap-5"
          >
            <div className="space-y-2.5">
              <h3 className="font-display text-base font-bold uppercase tracking-tight text-text-primary md:text-lg">
                {GANGSTA_INTRO.heading}
              </h3>

              <p className="font-sans text-[13.5px] leading-[1.62] text-text-secondary md:text-[14.5px]">
                {GANGSTA_INTRO.body}
              </p>
            </div>

            <div
              ref={panelRef}
              id="gangsta-tabpanel"
              role="tabpanel"
              aria-labelledby={`gangsta-tab-${activeCategory.id}`}
              className="border-l-2 border-accent bg-surface/65 p-4"
            >
              <span className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-accent">
                {activeCategory.index} {"//"} {activeCategory.headline}
              </span>
              <p className="mt-2 font-sans text-[13.5px] leading-[1.6] text-text-primary/90 md:text-[14px]">
                {activeCategory.description}
              </p>
            </div>

            {/* Configurable Social Movement CTA */}
            {primarySocial?.href ? (
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <MagneticWrap strength={5}>
                  <a
                    href={primarySocial.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/cta inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-text-primary transition-colors hover:text-accent"
                  >
                    <span>FOLLOW THE MOVEMENT</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </MagneticWrap>
                {activeSocials.length > 1 && (
                  <div className="flex items-center gap-3">
                    {activeSocials.map((s) => (
                      <a
                        key={s.id}
                        href={s.href!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[11px] uppercase tracking-[0.1em] text-text-secondary transition-colors hover:text-text-primary"
                      >
                        {s.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              isDevelopment && (
                <div className="pt-1">
                  <span
                    aria-label="Follow the movement — social URLs pending client configuration"
                    className="inline-flex items-center gap-2 border border-border bg-surface/50 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-text-secondary"
                  >
                    <span>FOLLOW THE MOVEMENT</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="border-l border-border pl-2 text-[9.5px] text-accent">
                      PENDING URLS
                    </span>
                  </span>
                </div>
              )
            )}
          </div>
        </div>

        {/* Right Hoodie Portrait (4 cols on desktop, subtly staggered down) */}
        <RightBrandPhoto category={activeCategory} />
      </div>

      {/* Lower Full-Width Monumental Staircase Poster Finale (Zero Collision) */}
      <div className="gangsta-poster-band">
        <div className="gangsta-wordmark-row-1">{wordmarkSlot}</div>
        <BrandGraphic className="gangsta-graphic-layer" />
      </div>
    </div>
  );
}
