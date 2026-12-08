"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { loadGsap, MOTION_CONFIG, prefersReducedMotion } from "@/lib/motion";

export interface TradingJourneyMotionProps {
  children: ReactNode;
  className?: string;
}

/**
 * Staged Section 03 ScrollTrigger orchestration:
 * - Stage A: Opposing left/right masked heading, divider expansion & label reveal
 * - Stage B: Horizontal ticker mask reveal
 * - Stage C: Independent terminal boot-up (border -> infobar -> controls -> chart -> disclosure)
 * Keeps Lightweight Charts canvas untouched so zooming/panning remain undisturbed.
 */
export function TradingJourneyMotion({
  children,
  className,
}: TradingJourneyMotionProps) {
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    let cancelled = false;
    let cleanupFn: (() => void) | undefined;

    loadGsap().then(({ gsap }) => {
      if (cancelled || !rootRef.current) return;

      const ctx = gsap.context(() => {
        // Stage A & B targets
        const label = root.querySelector<HTMLElement>("[data-trading-animate='label']");
        const divider = root.querySelector<HTMLElement>("[data-trading-animate='divider']");
        const headLeft = root.querySelector<HTMLElement>(
          "[data-trading-animate='headline-left']"
        );
        const headRight = root.querySelector<HTMLElement>(
          "[data-trading-animate='headline-right']"
        );
        const subtitle = root.querySelector<HTMLElement>(
          "[data-trading-animate='subtitle']"
        );
        const ticker = root.querySelector<HTMLElement>("[data-trading-animate='ticker']");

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
            { opacity: 0, x: -24 },
            { opacity: 1, x: 0, duration: 0.55, clearProps: "transform" },
            0
          );
        }

        if (divider) {
          introTl.fromTo(
            divider,
            { scaleX: 0, transformOrigin: "left center" },
            { scaleX: 1, duration: 0.85, clearProps: "transform" },
            0.06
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
            0.12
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
            0.18
          );
        }

        if (subtitle) {
          introTl.fromTo(
            subtitle,
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, duration: 0.65, clearProps: "transform" },
            0.34
          );
        }

        if (ticker) {
          introTl.fromTo(
            ticker,
            { clipPath: "inset(0% 100% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.9,
              ease: MOTION_CONFIG.ease.primary,
              clearProps: "clipPath",
            },
            0.42
          );
        }

        // Stage C: Independent Financial Terminal Boot-Up sequence
        const terminal = root.querySelector<HTMLElement>(
          "[data-trading-animate='terminal']"
        );
        const infobar = root.querySelector<HTMLElement>(
          "[data-trading-animate='infobar']"
        );
        const controlGroups = root.querySelectorAll<HTMLElement>(
          "[data-trading-animate='control-group']"
        );
        const chart = root.querySelector<HTMLElement>("[data-trading-animate='chart']");

        if (terminal) {
          const termTl = gsap.timeline({
            defaults: { ease: MOTION_CONFIG.ease.primary },
            scrollTrigger: {
              trigger: terminal,
              start: MOTION_CONFIG.scrollTrigger.start,
              once: true,
            },
          });

          termTl.fromTo(
            terminal,
            { clipPath: "inset(0% 100% 0% 0%)", opacity: 0.7 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              duration: 0.85,
              clearProps: "clipPath",
            },
            0
          );

          if (infobar) {
            termTl.fromTo(
              infobar,
              { opacity: 0, y: -10 },
              { opacity: 1, y: 0, duration: 0.45, clearProps: "transform" },
              0.24
            );
          }

          if (controlGroups.length > 0) {
            termTl.fromTo(
              controlGroups,
              { opacity: 0, y: -8 },
              {
                opacity: 1,
                y: 0,
                duration: 0.45,
                stagger: 0.09,
                clearProps: "transform",
              },
              0.34
            );
          }

          if (chart) {
            termTl.fromTo(
              chart,
              { clipPath: "inset(0% 100% 0% 0%)" },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 0.78,
                ease: MOTION_CONFIG.ease.secondary,
                clearProps: "clipPath",
              },
              0.42
            );
          }
        }
      }, root);

      cleanupFn = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      cleanupFn?.();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      id="trading"
      aria-labelledby="trading-heading"
      className={className}
    >
      {children}
    </section>
  );
}
