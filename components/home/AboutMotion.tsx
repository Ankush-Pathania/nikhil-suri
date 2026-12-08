"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  isCoarsePointer,
  loadGsap,
  MOTION_CONFIG,
  prefersReducedMotion,
} from "@/lib/motion";

export interface AboutMotionProps {
  children: ReactNode;
  className?: string;
}

/**
 * Orchestrates Section 02 Controlled Chaos geometry:
 * - Signature 4-piece diagonal corner assembly of the red graphic
 * - Directional portrait emergence behind the graphic
 * - Top-to-bottom vertical red divider draw & masked HELLO. reveal
 * - Right-to-left biography paragraph stagger + gradual ambient glow
 * - Distinct multi-layer scrubbed parallax depths across portrait, graphic, glow & labels
 */
export function AboutMotion({ children, className }: AboutMotionProps) {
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
        const glow = root.querySelector<HTMLElement>("[data-about-animate='glow']");
        const portraitMask = root.querySelector<HTMLElement>(
          "[data-about-animate='portrait-mask']"
        );
        const portraitImg = root.querySelector<HTMLElement>(
          "[data-about-animate='portrait-img']"
        );
        const shapes = root.querySelectorAll<SVGPathElement>("[data-about-shape]");
        const label = root.querySelector<HTMLElement>("[data-about-animate='label']");
        const infoBlocks = root.querySelectorAll<HTMLElement>(
          "[data-about-animate='info']"
        );
        const divider = root.querySelector<HTMLElement>(
          "[data-about-animate='divider']"
        );
        const hello = root.querySelector<HTMLElement>("[data-about-animate='hello']");
        const bioParagraphs = root.querySelectorAll<HTMLElement>(
          "[data-about-animate='bio-p']"
        );
        const footer = root.querySelector<HTMLElement>("[data-about-animate='footer']");

        const portraitParallax = root.querySelector<HTMLElement>(
          "[data-about-parallax='portrait']"
        );
        const graphicParallax = root.querySelector<HTMLElement>(
          "[data-about-parallax='graphic']"
        );
        const glowParallax = root.querySelector<HTMLElement>(
          "[data-about-parallax='glow']"
        );
        const labelParallax = root.querySelector<HTMLElement>(
          "[data-about-parallax='label']"
        );
        const graphicPointer = root.querySelector<HTMLElement>(
          "[data-about-pointer='graphic']"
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

            const diagX = isDesktop ? 84 : isTablet ? 52 : 28;
            const diagY = isDesktop ? 64 : isTablet ? 40 : 22;
            const bioDist = isDesktop ? 64 : isTablet ? 40 : 24;

            const tl = gsap.timeline({
              defaults: { ease: MOTION_CONFIG.ease.primary },
              scrollTrigger: {
                trigger: root,
                start: MOTION_CONFIG.scrollTrigger.start,
                once: true,
              },
            });

            // 1. Ambient red background glow softly materializes
            if (glow) {
              tl.fromTo(
                glow,
                { opacity: 0, scale: 0.85 },
                { opacity: 1, scale: 1, duration: 1.35, ease: MOTION_CONFIG.ease.secondary },
                0
              );
            }

            // 2. Signature 4-shape opposing diagonal corner assembly
            // Shape 0: top-left | Shape 1: top-right | Shape 2: bottom-left | Shape 3: bottom-right
            const cornerOffsets = [
              { x: -diagX, y: -diagY, rotation: -8 },
              { x: diagX, y: -diagY, rotation: 8 },
              { x: -diagX, y: diagY, rotation: 7 },
              { x: diagX, y: diagY, rotation: -7 },
            ] as const;

            shapes.forEach((shape, idx) => {
              const offset = cornerOffsets[idx] ?? cornerOffsets[0];
              tl.fromTo(
                shape,
                {
                  x: offset.x,
                  y: offset.y,
                  rotation: offset.rotation,
                  scale: 0.9,
                  opacity: 0,
                  transformOrigin: "50% 50%",
                },
                {
                  x: 0,
                  y: 0,
                  rotation: 0,
                  scale: 1,
                  opacity: 1,
                  duration: 0.98,
                  ease: MOTION_CONFIG.ease.primary,
                  clearProps: "transform,opacity",
                },
                0.08 + idx * MOTION_CONFIG.stagger.tight
              );
            });

            // 3. Portrait emerges cleanly from behind the geometric cluster
            if (portraitMask) {
              tl.fromTo(
                portraitMask,
                { clipPath: "inset(0% 100% 0% 0%)", y: isDesktop ? 28 : 16 },
                {
                  clipPath: "inset(0% 0% 0% 0%)",
                  y: 0,
                  duration: 1.05,
                  ease: MOTION_CONFIG.ease.primary,
                  clearProps: "clipPath,transform",
                },
                0.16
              );
            }

            if (portraitImg) {
              tl.fromTo(
                portraitImg,
                { scale: 1.08 },
                {
                  scale: 1,
                  duration: MOTION_CONFIG.duration.cinematic,
                  ease: MOTION_CONFIG.ease.secondary,
                  clearProps: "transform",
                },
                0.16
              );
            }

            // 4. Vertical red divider draws downward + HELLO. rises through mask
            if (divider) {
              tl.fromTo(
                divider,
                { scaleY: 0, transformOrigin: "top center" },
                {
                  scaleY: 1,
                  duration: 0.9,
                  ease: MOTION_CONFIG.ease.primary,
                  clearProps: "transform",
                },
                0.3
              );
            }

            if (hello) {
              tl.fromTo(
                hello,
                { yPercent: 108, opacity: 0.2 },
                {
                  yPercent: 0,
                  opacity: 1,
                  duration: 0.8,
                  ease: MOTION_CONFIG.ease.primary,
                  clearProps: "transform,opacity",
                },
                0.38
              );
            }

            // 5. Bio paragraphs enter sequentially from right
            if (bioParagraphs.length > 0) {
              tl.fromTo(
                bioParagraphs,
                { opacity: 0, x: bioDist },
                {
                  opacity: 1,
                  x: 0,
                  duration: 0.78,
                  stagger: MOTION_CONFIG.stagger.tight,
                  ease: MOTION_CONFIG.ease.primary,
                  clearProps: "transform,opacity",
                },
                0.5
              );
            }

            // 6. Left discipline tag & bottom info blocks enter from left / bottom
            if (label) {
              tl.fromTo(
                label,
                { opacity: 0, x: isDesktop ? -32 : -18 },
                { opacity: 1, x: 0, duration: 0.65, clearProps: "transform" },
                0.35
              );
            }

            if (infoBlocks.length > 0) {
              tl.fromTo(
                infoBlocks,
                { opacity: 0, y: 24 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.65,
                  stagger: MOTION_CONFIG.stagger.standard,
                  clearProps: "transform",
                },
                0.48
              );
            }

            // 7. Personal closing statement lands last
            if (footer) {
              tl.fromTo(
                footer,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.7, clearProps: "transform" },
                0.78
              );
            }

            // 8. Responsive multi-layer scroll depth parallax
            const pShift = isDesktop ? 28 : isTablet ? 18 : 10;
            const gShift = isDesktop ? 32 : isTablet ? 20 : 12;

            if (portraitParallax) {
              gsap.fromTo(
                portraitParallax,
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

            if (graphicParallax) {
              gsap.fromTo(
                graphicParallax,
                { y: -gShift },
                {
                  y: gShift,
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

            if (glowParallax && isDesktop) {
              gsap.fromTo(
                glowParallax,
                { y: -18 },
                {
                  y: 26,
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

            if (labelParallax && isDesktop) {
              gsap.fromTo(
                labelParallax,
                { y: 12 },
                {
                  y: -14,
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

        // Restrained desktop pointer-follow physics (5-8px) on red graphic
        if (!isCoarsePointer() && graphicPointer) {
          const moveX = gsap.quickTo(graphicPointer, "x", {
            duration: 0.55,
            ease: "power3.out",
          });
          const moveY = gsap.quickTo(graphicPointer, "y", {
            duration: 0.55,
            ease: "power3.out",
          });

          const onPointerMove = (e: PointerEvent) => {
            if (e.pointerType === "touch") return;
            const rect = root.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / rect.width - 0.5;
            const ny = (e.clientY - rect.top) / rect.height - 0.5;
            moveX(nx * 14);
            moveY(ny * 12);
          };

          const onPointerLeave = () => {
            moveX(0);
            moveY(0);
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
      id="about"
      aria-labelledby="about-heading"
      className={className}
    >
      {children}
    </section>
  );
}
