"use client";

import { useRef, type KeyboardEvent } from "react";
import type { BrandCategory, BrandCategoryId } from "@/lib/gangsta-data";
import { cn } from "@/lib/utils";

export interface BrandNavigationProps {
  categories: readonly BrandCategory[];
  activeId: BrandCategoryId;
  onSelect: (id: BrandCategoryId) => void;
  className?: string;
}

/**
 * Accessible vertical brand tab navigation (01 — MARKETS ... 04 — COMMUNITY)
 * with right-aligned indices, keyboard arrow navigation, and animated red underline.
 */
export function BrandNavigation({
  categories,
  activeId,
  onSelect,
  className,
}: BrandNavigationProps) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex = -1;
    if (e.key === "ArrowDown") nextIndex = (index + 1) % categories.length;
    else if (e.key === "ArrowUp")
      nextIndex = (index - 1 + categories.length) % categories.length;
    else if (e.key === "Home") nextIndex = 0;
    else if (e.key === "End") nextIndex = categories.length - 1;

    if (nextIndex !== -1) {
      e.preventDefault();
      const target = categories[nextIndex];
      onSelect(target.id);
      tabRefs.current[nextIndex]?.focus();
    }
  }

  return (
    <div
      role="tablist"
      aria-label="Gangsta Trading brand pillars"
      aria-orientation="vertical"
      className={cn("flex w-full flex-col", className)}
    >
      {categories.map((cat, idx) => {
        const active = cat.id === activeId;
        return (
          <button
            key={cat.id}
            ref={(el) => {
              tabRefs.current[idx] = el;
            }}
            id={`gangsta-tab-${cat.id}`}
            role="tab"
            type="button"
            aria-selected={active}
            aria-controls="gangsta-tabpanel"
            tabIndex={active ? 0 : -1}
            data-gangsta-animate="nav-row"
            onClick={() => onSelect(cat.id)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={cn(
              "group relative flex w-full items-center justify-between border-b border-border py-3 text-left transition-colors duration-200",
              "focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
            )}
          >
            <span
              className={cn(
                "font-mono text-xs uppercase tracking-[0.16em] transition-colors duration-200",
                active
                  ? "font-semibold text-text-primary"
                  : "text-text-secondary group-hover:text-text-primary"
              )}
            >
              {cat.label}
            </span>

            <span
              className={cn(
                "font-mono text-xs tabular-nums tracking-[0.12em] transition-transform duration-200",
                active
                  ? "-translate-x-1 font-semibold text-accent"
                  : "text-text-muted group-hover:-translate-x-1 group-hover:text-text-secondary"
              )}
            >
              {cat.index}
            </span>

            {/* Animated red active underline */}
            <span
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute bottom-[-1px] left-0 h-[2px] w-full origin-left bg-accent transition-transform duration-300 ease-[var(--ease-standard)]",
                active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50"
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
