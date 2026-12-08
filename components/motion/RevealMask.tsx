"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import { MOTION_TOKENS } from "@/lib/design-tokens";
import { prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface RevealMaskProps {
  children: ReactNode;
  as?: ElementType;
  delayMs?: number;
  staggerIndex?: number;
  once?: boolean;
  className?: string;
  innerClassName?: string;
}

/**
 * Editorial mask text reveal using GPU-accelerated CSS transforms and IntersectionObserver.
 */
export function RevealMask({
  children,
  as: Component = "div",
  delayMs = 0,
  staggerIndex = 0,
  once = true,
  className,
  innerClassName,
}: RevealMaskProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (prefersReducedMotion()) {
      const frame = window.requestAnimationFrame(() => setRevealed(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setRevealed(false);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once]);

  const computedDelay =
    delayMs + staggerIndex * (MOTION_TOKENS.staggerSec.base * 1000);

  return (
    <Component
      ref={ref}
      data-revealed={revealed ? "true" : "false"}
      className={cn("reveal-mask", className)}
    >
      <span
        style={{ transitionDelay: `${computedDelay}ms` }}
        className={cn("reveal-mask-inner block", innerClassName)}
      >
        {children}
      </span>
    </Component>
  );
}
