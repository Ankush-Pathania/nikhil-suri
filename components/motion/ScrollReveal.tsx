"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { MOTION_TOKENS } from "@/lib/design-tokens";
import { loadGsap, prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface ScrollRevealProps {
  children: ReactNode;
  engine?: "css" | "gsap";
  delayMs?: number;
  yOffset?: number;
  className?: string;
}

/**
 * Scroll-triggered entrance wrapper. Defaults to zero-dependency IntersectionObserver
 * + CSS transforms, with an optional lazy-loaded GSAP ScrollTrigger mode.
 */
export function ScrollReveal({
  children,
  engine = "css",
  delayMs = 0,
  yOffset = 20,
  className,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (prefersReducedMotion()) {
      const frame = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(frame);
    }

    if (engine === "gsap") {
      let cancelled = false;
      let revertFn: (() => void) | undefined;

      loadGsap().then(({ gsap }) => {
        if (cancelled) return;
        const ctx = gsap.context(() => {
          gsap.fromTo(
            node,
            { y: yOffset, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: MOTION_TOKENS.durationSec.slow,
              delay: delayMs / 1000,
              ease: MOTION_TOKENS.ease.gsapEntrance,
              clearProps: "transform",
              scrollTrigger: {
                trigger: node,
                start: "top 88%",
                once: true,
              },
            }
          );
        }, node);
        revertFn = () => ctx.revert();
      });

      return () => {
        cancelled = true;
        revertFn?.();
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -32px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [engine, delayMs, yOffset]);

  if (engine === "gsap") {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delayMs}ms`,
        transform: visible ? "translate3d(0, 0, 0)" : `translate3d(0, ${yOffset}px, 0)`,
      }}
      className={cn(
        "transition-[transform,opacity] duration-[var(--duration-slow)] ease-[var(--ease-entrance)] will-change-transform motion-reduce:transform-none motion-reduce:opacity-100",
        visible ? "opacity-100" : "opacity-0",
        className
      )}
    >
      {children}
    </div>
  );
}
