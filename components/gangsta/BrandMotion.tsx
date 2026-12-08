"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  drawSvgStrokes,
  isCoarsePointer,
  loadGsap,
  MOTION_CONFIG,
  prefersReducedMotion,
} from "@/lib/motion";

export interface BrandMotionProps {
  children: ReactNode;
  className?: string;
}

/**
 * Orchestrates Section 04 Cinematic Editorial choreography:
 * - Opposing directional rectangular image masks (left from left, right from right)
 *   paired with subtle 1.08 -> 1 image settle & opposing scroll-depth parallax
 * - Center vertical tabs entering from above + active underline focus
 * - Opposing horizontal kinetic typography (GANGSTA from left, TRADING. from right)
 * - Sequential bull SVG outline + internal strokes + red accent finish
 */
export function BrandMotion({ children, className }: BrandMotionProps) {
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
        const leftPhoto = root.querySelector<HTMLElement>(
          "[data-gangsta-animate='left-photo']"
        );
        const leftImg = root.querySelector<HTMLElement>(
          "[data-gangsta-animate='left-img']"
        );
        const rightPhoto = root.querySelector<HTMLElement>(
          "[data-gangsta-animate='right-photo']"
        );
        const rightImg = root.querySelector<HTMLElement>(
          "[data-gangsta-animate='right-img']"
        );
        const topbar = root.querySelector<HTMLElement>(
          "[data-gangsta-animate='topbar']"
        );
        const navRows = root.querySelectorAll<HTMLElement>(
          "[data-gangsta-animate='nav-row']"
        );
        const intro = root.querySelector<HTMLElement>(
          "[data-gangsta-animate='intro']"
        );
        const wordGangsta = root.querySelector<HTMLElement>(
          "[data-gangsta-animate='word-gangsta']"
        );
        const wordTrading = root.querySelector<HTMLElement>(
          "[data-gangsta-animate='word-trading']"
        );
        const strokes = root.querySelectorAll<SVGPathElement>(
          "[data-gangsta-stroke]"
        );

        const leftParallax = root.querySelector<HTMLElement>(
          "[data-gangsta-parallax='left-photo']"
        );
        const rightParallax = root.querySelector<HTMLElement>(
          "[data-gangsta-parallax='right-photo']"
        );
        const scrollGangsta = root.querySelector<HTMLElement>(
          "[data-gangsta-scroll='word-gangsta']"
        );
        const scrollTrading = root.querySelector<HTMLElement>(
          "[data-gangsta-scroll='word-trading']"
        );

        const tl = gsap.timeline({
          defaults: { ease: MOTION_CONFIG.ease.primary },
          scrollTrigger: {
            trigger: root,
            start: MOTION_CONFIG.scrollTrigger.start,
            once: true,
          },
        });

        // 1. Left photograph reveals horizontally from left with 1.08 -> 1 scale settle
        if (leftPhoto) {
          tl.fromTo(
            leftPhoto,
            { clipPath: "inset(0% 100% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: MOTION_CONFIG.duration.cinematic,
              ease: MOTION_CONFIG.ease.primary,
              clearProps: "clipPath",
            },
            0
          );
        }

        if (leftImg) {
          tl.fromTo(
            leftImg,
            { scale: 1.08 },
            {
              scale: 1,
              duration: MOTION_CONFIG.duration.cinematic + 0.15,
              ease: MOTION_CONFIG.ease.secondary,
              clearProps: "transform",
            },
            0
          );
        }

        // 2. Right photograph reveals horizontally from right with opposing scale settle
        if (rightPhoto) {
          tl.fromTo(
            rightPhoto,
            { clipPath: "inset(0% 0% 0% 100%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: MOTION_CONFIG.duration.cinematic,
              ease: MOTION_CONFIG.ease.primary,
              clearProps: "clipPath",
            },
            0.1
          );
        }

        if (rightImg) {
          tl.fromTo(
            rightImg,
            { scale: 1.08 },
            {
              scale: 1,
              duration: MOTION_CONFIG.duration.cinematic + 0.15,
              ease: MOTION_CONFIG.ease.secondary,
              clearProps: "transform",
            },
            0.1
          );
        }

        // 3. Top bar enters cleanly
        if (topbar) {
          tl.fromTo(
            topbar,
            { opacity: 0, y: -12 },
            { opacity: 1, y: 0, duration: 0.55, clearProps: "transform" },
            0.16
          );
        }

        // 4. Tabs enter from above with staggered timing
        if (navRows.length > 0) {
          tl.fromTo(
            navRows,
            { opacity: 0, y: -18 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              stagger: MOTION_CONFIG.stagger.tight,
              clearProps: "transform",
            },
            0.24
          );
        }

        // 5. Manifesto & active pillar description rise from below
        if (intro) {
          tl.fromTo(
            intro,
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.72, clearProps: "transform" },
            0.42
          );
        }

        // 6. Opposing horizontal kinetic typography inside overflow masks
        if (wordGangsta) {
          tl.fromTo(
            wordGangsta,
            { xPercent: -102, opacity: 0.2 },
            {
              xPercent: 0,
              opacity: 1,
              duration: MOTION_CONFIG.duration.standard,
              clearProps: "transform,opacity",
            },
            0.5
          );
        }

        if (wordTrading) {
          tl.fromTo(
            wordTrading,
            { xPercent: 102, opacity: 0.2 },
            {
              xPercent: 0,
              opacity: 1,
              duration: MOTION_CONFIG.duration.standard,
              clearProps: "transform,opacity",
            },
            0.58
          );
        }

        // 7. Progressive bull vector linework draw
        if (strokes.length > 0) {
          drawSvgStrokes(gsap, tl, strokes, 0.72, {
            duration: 0.9,
            stagger: 0.06,
          });
        }

        // Responsive scroll-depth parallax & horizontal typography drift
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

            const pShift = isDesktop ? 16 : isTablet ? 10 : 0;
            const textDrift = isDesktop ? 24 : isTablet ? 14 : 6;

            if (leftParallax) {
              gsap.fromTo(
                leftParallax,
                { y: pShift },
                {
                  y: -pShift,
                  ease: "none",
                  scrollTrigger: {
                    trigger: root,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                    invalidateOnRefresh: true,
                  },
                }
              );
            }

            if (rightParallax) {
              gsap.fromTo(
                rightParallax,
                { y: -pShift * 0.75 },
                {
                  y: pShift * 1.1,
                  ease: "none",
                  scrollTrigger: {
                    trigger: root,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                    invalidateOnRefresh: true,
                  },
                }
              );
            }

            if (scrollGangsta) {
              gsap.fromTo(
                scrollGangsta,
                { x: -textDrift },
                {
                  x: textDrift,
                  ease: "none",
                  scrollTrigger: {
                    trigger: root,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                    invalidateOnRefresh: true,
                  },
                }
              );
            }

            if (scrollTrading) {
              gsap.fromTo(
                scrollTrading,
                { x: textDrift },
                {
                  x: -textDrift,
                  ease: "none",
                  scrollTrigger: {
                    trigger: root,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                    invalidateOnRefresh: true,
                  },
                }
              );
            }
          }
        );

        // Restrained pointer-follow physics on desktop non-touch pointers
        if (!isCoarsePointer()) {
          const leftPointer = root.querySelector<HTMLElement>(
            "[data-gangsta-pointer='left-photo']"
          );
          const rightPointer = root.querySelector<HTMLElement>(
            "[data-gangsta-pointer='right-photo']"
          );
          const graphicPointer = root.querySelector<HTMLElement>(
            "[data-gangsta-pointer='graphic']"
          );

          const lx = leftPointer
            ? gsap.quickTo(leftPointer, "x", { duration: 0.6, ease: "power3.out" })
            : null;
          const ly = leftPointer
            ? gsap.quickTo(leftPointer, "y", { duration: 0.6, ease: "power3.out" })
            : null;
          const rx = rightPointer
            ? gsap.quickTo(rightPointer, "x", { duration: 0.6, ease: "power3.out" })
            : null;
          const ry = rightPointer
            ? gsap.quickTo(rightPointer, "y", { duration: 0.6, ease: "power3.out" })
            : null;
          const gx = graphicPointer
            ? gsap.quickTo(graphicPointer, "x", { duration: 0.5, ease: "power3.out" })
            : null;
          const gy = graphicPointer
            ? gsap.quickTo(graphicPointer, "y", { duration: 0.5, ease: "power3.out" })
            : null;

          const onPointerMove = (e: PointerEvent) => {
            if (e.pointerType === "touch") return;
            const rect = root.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / rect.width - 0.5;
            const ny = (e.clientY - rect.top) / rect.height - 0.5;

            lx?.(nx * 10);
            ly?.(ny * 8);
            rx?.(-nx * 12);
            ry?.(-ny * 10);
            gx?.(nx * 14);
            gy?.(ny * 14);
          };

          const onPointerLeave = () => {
            lx?.(0);
            ly?.(0);
            rx?.(0);
            ry?.(0);
            gx?.(0);
            gy?.(0);
          };

          root.addEventListener("pointermove", onPointerMove, { passive: true });
          root.addEventListener("pointerleave", onPointerLeave);

          cleanupFns.push(() => {
            root.removeEventListener("pointermove", onPointerMove);
            root.removeEventListener("pointerleave", onPointerLeave);
          });
        }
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
      id="ventures"
      aria-labelledby="gangsta-heading"
      className={className}
    >
      {children}
    </section>
  );
}
