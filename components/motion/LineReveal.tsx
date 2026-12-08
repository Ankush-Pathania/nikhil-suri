"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface LineRevealProps {
  tone?: "subtle" | "strong" | "accent";
  thickness?: 1 | 2 | 3;
  delayMs?: number;
  className?: string;
}

const TONE_CLASSES = {
  subtle: "bg-border",
  strong: "bg-border-strong",
  accent: "bg-accent",
} as const;

const THICKNESS_CLASSES = {
  1: "h-px",
  2: "h-[2px]",
  3: "h-[3px]",
} as const;

/**
 * Animated horizontal border/rule reveal using CSS scaleX transform.
 */
export function LineReveal({
  tone = "accent",
  thickness = 2,
  delayMs = 0,
  className,
}: LineRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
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
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-revealed={revealed ? "true" : "false"}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={cn(
        "line-reveal w-full",
        TONE_CLASSES[tone],
        THICKNESS_CLASSES[thickness],
        className
      )}
    />
  );
}
