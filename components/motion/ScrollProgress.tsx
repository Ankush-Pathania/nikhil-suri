"use client";

import { useEffect, useRef } from "react";
import { loadGsap, prefersReducedMotion } from "@/lib/motion";

/**
 * Minimal 2px top red scroll progress line synchronized via GSAP ScrollTrigger.
 * Maps scroll position [0 .. ScrollTrigger.maxScroll(window)] directly to GPU
 * transform `scaleX` with zero React re-renders.
 */
export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    if (prefersReducedMotion()) {
      const sync = () => {
        const doc = document.documentElement;
        const max = Math.max(1, doc.scrollHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, window.scrollY / max));
        bar.style.transform = `scaleX(${progress})`;
      };
      sync();
      window.addEventListener("scroll", sync, { passive: true });
      window.addEventListener("resize", sync);
      return () => {
        window.removeEventListener("scroll", sync);
        window.removeEventListener("resize", sync);
      };
    }

    let cancelled = false;
    let revertFn: (() => void) | undefined;

    loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (cancelled || !barRef.current) return;

      const setScaleX = gsap.quickSetter(barRef.current, "scaleX");

      const ctx = gsap.context(() => {
        ScrollTrigger.create({
          start: 0,
          end: "max",
          invalidateOnRefresh: true,
          onUpdate: (self) => setScaleX(self.progress),
          onRefresh: (self) => setScaleX(self.progress),
        });
      });

      const onResize = () => ScrollTrigger.refresh();
      window.addEventListener("resize", onResize);

      revertFn = () => {
        window.removeEventListener("resize", onResize);
        ctx.revert();
      };
    });

    return () => {
      cancelled = true;
      revertFn?.();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] w-full overflow-hidden bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left scale-x-0 bg-accent will-change-transform"
      />
    </div>
  );
}
