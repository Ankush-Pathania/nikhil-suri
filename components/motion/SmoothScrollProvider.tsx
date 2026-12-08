"use client";

import { useEffect, type ReactNode } from "react";
import {
  isCoarsePointer,
  loadGsap,
  loadLenis,
  MOTION_CONFIG,
  prefersReducedMotion,
  registerLenisInstance,
} from "@/lib/motion";

export interface SmoothScrollProviderProps {
  children: ReactNode;
  /** Enables Lenis smooth scroll on desktop/tablet fine/inertial pointers when reduced-motion is off. */
  enabled?: boolean;
}

/**
 * Global Lenis smooth-scroll controller synchronized to the GSAP ticker.
 * Single animation frame loop driving both inertial scrolling and ScrollTrigger.
 */
export function SmoothScrollProvider({
  children,
  enabled = true,
}: SmoothScrollProviderProps) {
  useEffect(() => {
    if (!enabled) return;

    let cancelled = false;
    let cleanupFn: (() => void) | undefined;

    Promise.all([loadGsap(), loadLenis()]).then(([{ gsap, ScrollTrigger }, Lenis]) => {
      if (cancelled) return;

      const reduced = prefersReducedMotion();
      const coarse = isCoarsePointer();

      // Refresh ScrollTrigger once webfonts finish loading so heights match typography
      if (document.fonts?.ready) {
        document.fonts.ready.then(() => {
          if (!cancelled) ScrollTrigger.refresh();
        });
      }

      if (reduced || coarse) {
        // Still allow clean hash jumps under native scroll
        if (window.location.hash) {
          const target = document.getElementById(window.location.hash.slice(1));
          target?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
        }
        return;
      }

      const lenis = new Lenis({
        lerp: MOTION_CONFIG.lenis.lerp,
        wheelMultiplier: MOTION_CONFIG.lenis.wheelMultiplier,
        smoothWheel: MOTION_CONFIG.lenis.smoothWheel,
        syncTouch: MOTION_CONFIG.lenis.syncTouch,
        autoRaf: false,
      });

      registerLenisInstance(lenis);

      const onLenisScroll = () => {
        ScrollTrigger.update();
      };
      lenis.on("scroll", onLenisScroll);

      const tick = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      // Respect body scroll-locks from modals / mobile drawer cleanly
      const syncScrollLock = () => {
        const locked =
          document.body.style.overflow === "hidden" ||
          Boolean(document.querySelector('[role="dialog"][aria-modal="true"][aria-hidden="false"], [role="dialog"][aria-modal="true"]:not([aria-hidden])'));
        if (locked) lenis.stop();
        else lenis.start();
      };

      const lockObserver = new MutationObserver(syncScrollLock);
      lockObserver.observe(document.body, {
        attributes: true,
        attributeFilter: ["style"],
        childList: true,
        subtree: true,
      });

      // Handle direct URL hashes and browser back/forward hash navigation
      const handleHashNavigation = () => {
        const hash = window.location.hash;
        if (!hash) return;
        const target = document.getElementById(hash.slice(1));
        if (target) {
          lenis.scrollTo(target, { offset: 0, duration: 0.9 });
        }
      };

      if (window.location.hash) {
        window.requestAnimationFrame(handleHashNavigation);
      }
      window.addEventListener("hashchange", handleHashNavigation);

      cleanupFn = () => {
        window.removeEventListener("hashchange", handleHashNavigation);
        lockObserver.disconnect();
        gsap.ticker.remove(tick);
        lenis.off("scroll", onLenisScroll);
        registerLenisInstance(null);
        lenis.destroy();
      };
    });

    return () => {
      cancelled = true;
      cleanupFn?.();
    };
  }, [enabled]);

  return <>{children}</>;
}
