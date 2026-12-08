"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { loadGsap, MOTION_CONFIG, prefersReducedMotion } from "@/lib/motion";

export interface AchievementMotionProps {
  children: ReactNode;
  className?: string;
}

/**
 * Orchestrates Section 05 Controlled Chaos exhibition choreography:
 * - LESS TALK. from left, MORE PROOF. from bottom mask, subtitle from right
 * - Statistics dividers expand horizontally; figures rise via vertical text masks (no counters)
 * - Visible gallery cards enter diagonally (bottom-right) with rectangular image clip mask;
 *   offscreen horizontal cards reveal cleanly on horizontal gallery scroll
 */
export function AchievementMotion({
  children,
  className,
}: AchievementMotionProps) {
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    let cancelled = false;
    const cleanupFns: Array<() => void> = [];

    loadGsap().then(({ gsap }) => {
      if (cancelled || !rootRef.current) return;

      const mm = gsap.matchMedia();

      const ctx = gsap.context(() => {
        const label = root.querySelector<HTMLElement>(
          "[data-achievements-animate='label']"
        );
        const headLeft = root.querySelector<HTMLElement>(
          "[data-achievements-animate='headline-left']"
        );
        const headBottom = root.querySelector<HTMLElement>(
          "[data-achievements-animate='headline-bottom']"
        );
        const subtitle = root.querySelector<HTMLElement>(
          "[data-achievements-animate='subtitle']"
        );
        const statDividers = root.querySelectorAll<HTMLElement>(
          "[data-achievements-animate='stat-divider']"
        );
        const statFigures = root.querySelectorAll<HTMLElement>(
          "[data-achievements-animate='stat-figure']"
        );
        const statLabels = root.querySelectorAll<HTMLElement>(
          "[data-achievements-animate='stat-label']"
        );
        const statNotes = root.querySelectorAll<HTMLElement>(
          "[data-achievements-animate='stat-note']"
        );
        const controls = root.querySelector<HTMLElement>(
          "[data-achievements-animate='controls']"
        );

        const track = root.querySelector<HTMLElement>(
          "[data-achievements-animate='gallery']"
        );
        const slides = Array.from(
          root.querySelectorAll<HTMLElement>("[data-gallery-slide]")
        );

        mm.add(
          {
            isDesktop: MOTION_CONFIG.breakpoints.desktop,
            isTablet: MOTION_CONFIG.breakpoints.tablet,
            isMobile: MOTION_CONFIG.breakpoints.mobile,
          },
          (context) => {
            const { isDesktop, isTablet } = context.conditions as {
              isDesktop: boolean;
              isTablet: boolean;
            };
            const subDist = isDesktop ? 56 : isTablet ? 36 : 20;
            const cardDist = isDesktop ? 42 : isTablet ? 28 : 18;

            const tl = gsap.timeline({
              defaults: { ease: MOTION_CONFIG.ease.primary },
              scrollTrigger: {
                trigger: root,
                start: MOTION_CONFIG.scrollTrigger.start,
                once: true,
              },
            });

            if (label) {
              tl.fromTo(
                label,
                { opacity: 0, x: -20 },
                { opacity: 1, x: 0, duration: 0.55, clearProps: "transform" },
                0
              );
            }

            if (headLeft) {
              tl.fromTo(
                headLeft,
                { xPercent: -102, opacity: 0.2 },
                {
                  xPercent: 0,
                  opacity: 1,
                  duration: MOTION_CONFIG.duration.standard,
                  clearProps: "transform,opacity",
                },
                0.08
              );
            }

            if (headBottom) {
              tl.fromTo(
                headBottom,
                { yPercent: 106, opacity: 0.2 },
                {
                  yPercent: 0,
                  opacity: 1,
                  duration: MOTION_CONFIG.duration.standard,
                  clearProps: "transform,opacity",
                },
                0.16
              );
            }

            if (subtitle) {
              tl.fromTo(
                subtitle,
                { opacity: 0, x: subDist },
                {
                  opacity: 1,
                  x: 0,
                  duration: 0.75,
                  clearProps: "transform",
                },
                0.22
              );
            }

            if (statDividers.length > 0) {
              tl.fromTo(
                statDividers,
                { scaleX: 0 },
                {
                  scaleX: 1,
                  duration: 0.8,
                  stagger: 0.1,
                  clearProps: "transform",
                },
                0.26
              );
            }

            if (statFigures.length > 0) {
              tl.fromTo(
                statFigures,
                { yPercent: 108, opacity: 0.2 },
                {
                  yPercent: 0,
                  opacity: 1,
                  duration: 0.72,
                  stagger: MOTION_CONFIG.stagger.tight,
                  clearProps: "transform,opacity",
                },
                0.32
              );
            }

            if (statLabels.length > 0) {
              tl.fromTo(
                statLabels,
                { opacity: 0, y: 10 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.5,
                  stagger: MOTION_CONFIG.stagger.tight,
                  clearProps: "transform",
                },
                0.38
              );
            }

            if (statNotes.length > 0) {
              tl.fromTo(
                statNotes,
                { opacity: 0, y: 8 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.5,
                  stagger: MOTION_CONFIG.stagger.tight,
                  clearProps: "transform",
                },
                0.44
              );
            }

            // Animate currently visible gallery cards on section enter,
            // and observe horizontal offscreen cards independently when scrolled in
            const animateCardIn = (slide: HTMLElement, delay = 0) => {
              if (slide.dataset.cardRevealed === "true") return;
              slide.dataset.cardRevealed = "true";

              const imgMask = slide.querySelector<HTMLElement>(
                "[data-card-image-mask]"
              );
              const body = slide.querySelector<HTMLElement>("[data-card-body]");

              const cardTl = gsap.timeline({
                delay,
                defaults: { ease: MOTION_CONFIG.ease.primary },
              });

              cardTl.fromTo(
                slide,
                { x: cardDist, y: cardDist * 0.65, opacity: 0 },
                {
                  x: 0,
                  y: 0,
                  opacity: 1,
                  duration: 0.78,
                  clearProps: "transform,opacity",
                },
                0
              );

              if (imgMask) {
                cardTl.fromTo(
                  imgMask,
                  { clipPath: "inset(0% 100% 0% 0%)" },
                  {
                    clipPath: "inset(0% 0% 0% 0%)",
                    duration: 0.85,
                    clearProps: "clipPath",
                  },
                  0.06
                );
              }

              if (body) {
                cardTl.fromTo(
                  body,
                  { opacity: 0, y: 12 },
                  {
                    opacity: 1,
                    y: 0,
                    duration: 0.55,
                    clearProps: "transform",
                  },
                  0.24
                );
              }
            };

            if (track && slides.length > 0) {
              // Prepare offscreen horizontal cards softly without blocking layout
              const obs = new IntersectionObserver(
                (entries) => {
                  const visibleQueue = entries
                    .filter((e) => e.isIntersecting)
                    .map((e) => e.target as HTMLElement);

                  visibleQueue.forEach((el, idx) => {
                    animateCardIn(el, idx * MOTION_CONFIG.stagger.tight);
                    obs.unobserve(el);
                  });
                },
                {
                  root: null,
                  threshold: 0.12,
                }
              );

              slides.forEach((slide) => {
                obs.observe(slide);
              });

              cleanupFns.push(() => obs.disconnect());
            }

            if (controls) {
              tl.fromTo(
                controls,
                { opacity: 0, y: 12 },
                { opacity: 1, y: 0, duration: 0.5, clearProps: "transform" },
                0.55
              );
            }
          }
        );
      }, root);

      cleanupFns.push(() => {
        mm.revert();
        ctx.revert();
      });
    });

    return () => {
      cancelled = true;
      for (const fn of cleanupFns) fn();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      id="proof"
      aria-labelledby="achievements-heading"
      className={className}
    >
      {children}
    </section>
  );
}
