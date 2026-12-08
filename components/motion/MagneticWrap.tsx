"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { isCoarsePointer, loadGsap, prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface MagneticWrapProps {
  children: ReactNode;
  /** Maximum pixel pull in any direction (clamped cleanly within 4-8px). */
  strength?: number;
  className?: string;
}

/**
 * Zero-rerender GSAP quickTo magnetic wrapper for interactive desktop triggers.
 * Bypassed cleanly on touch devices, prefers-reduced-motion, and keyboard focus.
 */
export function MagneticWrap({
  children,
  strength = 6,
  className,
}: MagneticWrapProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const clampedStrength = Math.min(8, Math.max(4, strength));

  useEffect(() => {
    const node = ref.current;
    if (!node || prefersReducedMotion() || isCoarsePointer()) return;

    let cancelled = false;
    let cleanupFn: (() => void) | undefined;

    loadGsap().then(({ gsap }) => {
      if (cancelled || !ref.current) return;

      const moveX = gsap.quickTo(node, "x", { duration: 0.32, ease: "power3.out" });
      const moveY = gsap.quickTo(node, "y", { duration: 0.32, ease: "power3.out" });

      const onPointerMove = (e: PointerEvent) => {
        if (e.pointerType === "touch") return;
        // Do not displace keyboard-focused child controls
        if (node.querySelector(":focus-visible")) return;

        const rect = node.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;

        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;

        moveX(relX * clampedStrength * 2);
        moveY(relY * clampedStrength * 2);
      };

      const onPointerLeave = () => {
        moveX(0);
        moveY(0);
      };

      node.addEventListener("pointermove", onPointerMove, { passive: true });
      node.addEventListener("pointerleave", onPointerLeave);

      cleanupFn = () => {
        node.removeEventListener("pointermove", onPointerMove);
        node.removeEventListener("pointerleave", onPointerLeave);
        gsap.set(node, { clearProps: "transform" });
      };
    });

    return () => {
      cancelled = true;
      cleanupFn?.();
    };
  }, [clampedStrength]);

  return (
    <div ref={ref} className={cn("inline-block motion-reduce:transform-none", className)}>
      {children}
    </div>
  );
}
