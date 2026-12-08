"use client";

import { useEffect, useRef } from "react";
import { isCoarsePointer, loadGsap, prefersReducedMotion } from "@/lib/motion";

/**
 * Subtle desktop-only fine-pointer custom cursor using GSAP quickTo.
 * Adapts state over interactive controls (`pointer`) and horizontal draggable
 * gallery (`drag`), while yielding native cursor inside inputs & live charts.
 */
export function CustomCursor() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dragLabelRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion() || isCoarsePointer()) return;

    const wrap = wrapRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const dragLabel = dragLabelRef.current;
    if (!wrap || !dot || !ring || !dragLabel) return;

    let cancelled = false;
    let cleanupFn: (() => void) | undefined;

    loadGsap().then(({ gsap }) => {
      if (cancelled) return;

      const moveDotX = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3.out" });
      const moveDotY = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3.out" });
      const moveRingX = gsap.quickTo(ring, "x", { duration: 0.3, ease: "power3.out" });
      const moveRingY = gsap.quickTo(ring, "y", { duration: 0.3, ease: "power3.out" });

      let visible = false;
      let mode: "default" | "interactive" | "drag" | "native" = "default";

      const setMode = (next: typeof mode) => {
        if (mode === next) return;
        mode = next;

        if (next === "native") {
          gsap.to([dot, ring], { opacity: 0, duration: 0.15, overwrite: "auto" });
          return;
        }

        if (next === "drag") {
          gsap.to(dot, { opacity: 0, scale: 0.5, duration: 0.18, overwrite: "auto" });
          gsap.to(ring, {
            opacity: 1,
            scale: 1.9,
            borderColor: "#ff2525",
            backgroundColor: "rgba(255, 37, 37, 0.14)",
            duration: 0.22,
            ease: "power3.out",
            overwrite: "auto",
          });
          gsap.to(dragLabel, { opacity: 1, duration: 0.18, overwrite: "auto" });
          return;
        }

        gsap.to(dragLabel, { opacity: 0, duration: 0.14, overwrite: "auto" });

        if (next === "interactive") {
          gsap.to(dot, { opacity: 1, scale: 1.35, duration: 0.18, overwrite: "auto" });
          gsap.to(ring, {
            opacity: 0.95,
            scale: 1.5,
            borderColor: "#ff2525",
            backgroundColor: "rgba(255, 37, 37, 0.06)",
            duration: 0.22,
            ease: "power3.out",
            overwrite: "auto",
          });
          return;
        }

        gsap.to(dot, { opacity: 1, scale: 1, duration: 0.18, overwrite: "auto" });
        gsap.to(ring, {
          opacity: 0.72,
          scale: 1,
          borderColor: "rgba(255, 37, 37, 0.7)",
          backgroundColor: "transparent",
          duration: 0.22,
          ease: "power3.out",
          overwrite: "auto",
        });
      };

      const onPointerMove = (e: PointerEvent) => {
        if (e.pointerType === "touch") {
          gsap.set(wrap, { display: "none" });
          return;
        }

        if (!visible) {
          visible = true;
          gsap.set(wrap, { opacity: 1 });
        }

        moveDotX(e.clientX);
        moveDotY(e.clientY);
        moveRingX(e.clientX);
        moveRingY(e.clientY);

        const target = e.target as HTMLElement | null;
        if (!target) return;

        // Yield cleanly inside inputs, selects, textareas, and the interactive chart canvas
        if (
          target.closest(
            "input, textarea, select, [data-trading-animate='chart'] canvas, [data-cursor-native]"
          )
        ) {
          setMode("native");
          return;
        }

        if (target.closest(".achievements-gallery-track")) {
          setMode("drag");
          return;
        }

        if (
          target.closest(
            "a, button, [role='button'], [role='tab'], [role='switch'], [data-journey-node]"
          )
        ) {
          setMode("interactive");
          return;
        }

        setMode("default");
      };

      const onMouseLeave = () => {
        visible = false;
        gsap.to(wrap, { opacity: 0, duration: 0.2, overwrite: "auto" });
      };

      const onMouseEnter = () => {
        if (mode !== "native") {
          visible = true;
          gsap.to(wrap, { opacity: 1, duration: 0.2, overwrite: "auto" });
        }
      };

      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.documentElement.addEventListener("mouseleave", onMouseLeave);
      document.documentElement.addEventListener("mouseenter", onMouseEnter);

      cleanupFn = () => {
        window.removeEventListener("pointermove", onPointerMove);
        document.documentElement.removeEventListener("mouseleave", onMouseLeave);
        document.documentElement.removeEventListener("mouseenter", onMouseEnter);
      };
    });

    return () => {
      cancelled = true;
      cleanupFn?.();
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] opacity-0 max-md:hidden"
    >
      {/* Ring */}
      <div
        ref={ringRef}
        className="fixed left-0 top-0 -ml-4 -mt-4 flex h-8 w-8 items-center justify-center rounded-full border border-accent/70 will-change-transform"
      >
        <span
          ref={dragLabelRef}
          className="font-mono text-[6px] font-bold tracking-[0.18em] text-accent opacity-0"
        >
          DRAG
        </span>
      </div>

      {/* Center Red Dot */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 -ml-[3px] -mt-[3px] h-1.5 w-1.5 bg-accent will-change-transform"
      />
    </div>
  );
}
