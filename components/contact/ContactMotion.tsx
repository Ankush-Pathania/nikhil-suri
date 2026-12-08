"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  isCoarsePointer,
  loadGsap,
  MOTION_CONFIG,
  prefersReducedMotion,
} from "@/lib/motion";

export interface ContactMotionProps {
  children: ReactNode;
  className?: string;
}

/**
 * Orchestrates Section 06 Controlled Chaos directional finale:
 * - Part A: GOOD THINGS (from left), START HERE. (from right), subtitle (bottom)
 * - Alternating service rows (01 left, 02 right, 03 left, 04 right) + divider scaleX
 * - Part B: Red Curtain bottom-to-top wipe reveal on footer, staggered LET'S TALK.
 *   character rise + subtle horizontal scroll drift, left-to-right black divider,
 *   staggered social channels, disclosure fade & Back-to-Top entry.
 */
export function ContactMotion({ children, className }: ContactMotionProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);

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
          "[data-contact-animate='label']"
        );
        const headLeft = root.querySelector<HTMLElement>(
          "[data-contact-animate='heading-left']"
        );
        const headRight = root.querySelector<HTMLElement>(
          "[data-contact-animate='heading-right']"
        );
        const subtitle = root.querySelector<HTMLElement>(
          "[data-contact-animate='subtitle']"
        );
        const rows = root.querySelectorAll<HTMLElement>(
          "[data-contact-animate='row']"
        );
        const rowDividers = root.querySelectorAll<HTMLElement>(
          "[data-contact-animate='row-divider']"
        );

        const footer = root.querySelector<HTMLElement>(
          "[data-contact-animate='footer']"
        );
        const availability = root.querySelector<HTMLElement>(
          "[data-contact-animate='availability']"
        );
        const editorialMsg = root.querySelector<HTMLElement>(
          "[data-contact-animate='editorial-msg']"
        );
        const letters = root.querySelectorAll<HTMLElement>(
          "[data-footer-letter]"
        );
        const socialItems = root.querySelectorAll<HTMLElement>(
          "[data-contact-animate='social-item']"
        );
        const footerDivider = root.querySelector<HTMLElement>(
          "[data-contact-animate='footer-divider']"
        );
        const footerBottom = root.querySelector<HTMLElement>(
          "[data-contact-animate='footer-bottom']"
        );
        const footerLegal = root.querySelector<HTMLElement>(
          "[data-contact-animate='footer-legal']"
        );
        const backToTop = root.querySelector<HTMLElement>(
          "[data-contact-animate='back-to-top']"
        );
        const footerDrift = root.querySelector<HTMLElement>(
          "[data-footer-scroll='drift']"
        );
        const footerPointer = root.querySelector<HTMLElement>(
          "[data-footer-pointer]"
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

            const rowDist = isDesktop ? 68 : isTablet ? 44 : 24;
            const driftDist = isDesktop ? 16 : isTablet ? 10 : 5;

            // Part A: Work With Me + Alternating Service Rows
            const introTl = gsap.timeline({
              defaults: { ease: MOTION_CONFIG.ease.primary },
              scrollTrigger: {
                trigger: root,
                start: MOTION_CONFIG.scrollTrigger.start,
                once: true,
              },
            });

            if (label) {
              introTl.fromTo(
                label,
                { opacity: 0, x: -20 },
                { opacity: 1, x: 0, duration: 0.5, clearProps: "transform" },
                0
              );
            }

            if (headLeft) {
              introTl.fromTo(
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

            if (headRight) {
              introTl.fromTo(
                headRight,
                { xPercent: 102, opacity: 0.2 },
                {
                  xPercent: 0,
                  opacity: 1,
                  duration: MOTION_CONFIG.duration.standard,
                  clearProps: "transform,opacity",
                },
                0.14
              );
            }

            if (subtitle) {
              introTl.fromTo(
                subtitle,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.6, clearProps: "transform" },
                0.24
              );
            }

            if (rowDividers.length > 0) {
              introTl.fromTo(
                rowDividers,
                { scaleX: 0 },
                {
                  scaleX: 1,
                  duration: 0.75,
                  stagger: 0.08,
                  clearProps: "transform",
                },
                0.28
              );
            }

            // Alternating directional service rows (01 left, 02 right, 03 left, 04 right)
            rows.forEach((row, idx) => {
              const fromX = idx % 2 === 0 ? -rowDist : rowDist;
              introTl.fromTo(
                row,
                { x: fromX, opacity: 0 },
                {
                  x: 0,
                  opacity: 1,
                  duration: 0.72,
                  clearProps: "transform,opacity",
                },
                0.32 + idx * MOTION_CONFIG.stagger.tight
              );
            });

            // Part B: Red Curtain Finale Footer
            if (footer) {
              const footerTl = gsap.timeline({
                defaults: { ease: MOTION_CONFIG.ease.primary },
                scrollTrigger: {
                  trigger: footer,
                  start: "top 88%",
                  once: true,
                },
              });

              // Red background curtain reveal (bottom -> top) without extra scroll height
              footerTl.fromTo(
                footer,
                { clipPath: "inset(100% 0% 0% 0%)" },
                {
                  clipPath: "inset(0% 0% 0% 0%)",
                  duration: 0.95,
                  ease: MOTION_CONFIG.ease.primary,
                  clearProps: "clipPath",
                },
                0
              );

              if (availability) {
                footerTl.fromTo(
                  availability,
                  { opacity: 0, y: 12 },
                  { opacity: 1, y: 0, duration: 0.5, clearProps: "transform" },
                  0.22
                );
              }

              if (editorialMsg) {
                footerTl.fromTo(
                  editorialMsg,
                  { opacity: 0, y: 14 },
                  { opacity: 1, y: 0, duration: 0.55, clearProps: "transform" },
                  0.28
                );
              }

              if (letters.length > 0) {
                footerTl.fromTo(
                  letters,
                  { yPercent: 112, opacity: 0.2 },
                  {
                    yPercent: 0,
                    opacity: 1,
                    duration: 0.75,
                    stagger: 0.028,
                    ease: MOTION_CONFIG.ease.primary,
                    clearProps: "transform,opacity",
                  },
                  0.2
                );
              }

              if (socialItems.length > 0) {
                footerTl.fromTo(
                  socialItems,
                  { opacity: 0, y: 14 },
                  {
                    opacity: 1,
                    y: 0,
                    duration: 0.5,
                    stagger: 0.07,
                    clearProps: "transform",
                  },
                  0.36
                );
              }

              if (footerDivider) {
                footerTl.fromTo(
                  footerDivider,
                  { scaleX: 0 },
                  { scaleX: 1, duration: 0.75, clearProps: "transform" },
                  0.45
                );
              }

              if (footerBottom) {
                footerTl.fromTo(
                  footerBottom,
                  { opacity: 0, y: 12 },
                  { opacity: 1, y: 0, duration: 0.55, clearProps: "transform" },
                  0.52
                );
              }

              if (footerLegal) {
                footerTl.fromTo(
                  footerLegal,
                  { opacity: 0 },
                  { opacity: 1, duration: 0.6 },
                  0.6
                );
              }

              if (backToTop) {
                footerTl.fromTo(
                  backToTop,
                  { opacity: 0, y: 12 },
                  { opacity: 1, y: 0, duration: 0.5, clearProps: "transform" },
                  0.64
                );
              }

              // Subtle scroll-linked horizontal drift on LET'S TALK.
              if (footerDrift) {
                gsap.fromTo(
                  footerDrift,
                  { x: -driftDist },
                  {
                    x: driftDist,
                    ease: "none",
                    scrollTrigger: {
                      trigger: footer,
                      start: "top bottom",
                      end: "bottom bottom",
                      scrub: true,
                      invalidateOnRefresh: true,
                    },
                  }
                );
              }
            }
          }
        );

        // Subtle pointer shift on desktop non-touch pointers
        if (footer && footerPointer && !isCoarsePointer()) {
          const moveX = gsap.quickTo(footerPointer, "x", {
            duration: 0.6,
            ease: "power3.out",
          });

          const onPointerMove = (e: PointerEvent) => {
            if (e.pointerType === "touch") return;
            const rect = footer.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / rect.width - 0.5;
            moveX(nx * 14);
          };

          const onPointerLeave = () => moveX(0);

          footer.addEventListener("pointermove", onPointerMove, { passive: true });
          footer.addEventListener("pointerleave", onPointerLeave);

          cleanupFns.push(() => {
            footer.removeEventListener("pointermove", onPointerMove);
            footer.removeEventListener("pointerleave", onPointerLeave);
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
    <div ref={rootRef} id="contact" className={className}>
      {children}
    </div>
  );
}
