"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { MagneticWrap } from "@/components/motion";
import { scrollToTarget } from "@/lib/motion";

/**
 * Dynamic copyright year safe under Next.js Cache Components prerendering.
 */
export function CopyrightYear({ fallbackYear = 2026 }: { fallbackYear?: number }) {
  const [year, setYear] = useState(fallbackYear);

  useEffect(() => {
    const current = new Date().getFullYear();
    if (current !== fallbackYear) {
      const frame = window.requestAnimationFrame(() => setYear(current));
      return () => window.cancelAnimationFrame(frame);
    }
    return undefined;
  }, [fallbackYear]);

  return <>{year}</>;
}

/**
 * Accessible smooth Back-to-Top button routed through unified Lenis/native scroll.
 */
export function BackToTopButton() {
  return (
    <MagneticWrap strength={5}>
      <button
        type="button"
        onClick={() => scrollToTarget(0)}
        data-contact-animate="back-to-top"
        className="group/top inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-black focus-visible:outline-2 focus-visible:outline-black focus-visible:outline-offset-3"
      >
        <span>BACK TO TOP</span>
        <ArrowUp
          className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover/top:-translate-y-1"
          aria-hidden="true"
        />
      </button>
    </MagneticWrap>
  );
}
