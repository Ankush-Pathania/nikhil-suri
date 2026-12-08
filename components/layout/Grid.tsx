import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type GridGap = "none" | "sm" | "md" | "lg";

export interface GridProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  /** Responsive 4/8/12-column grid by default, or fixed column preset for bento blocks. */
  variant?: "responsive" | "bento" | "split" | "thirds" | "quarters";
  gap?: GridGap;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<NonNullable<GridProps["variant"]>, string> = {
  responsive: "grid-cols-4 md:grid-cols-8 lg:grid-cols-12",
  bento: "grid-cols-1 md:grid-cols-6 lg:grid-cols-12 auto-rows-[minmax(140px,auto)]",
  split: "grid-cols-1 lg:grid-cols-2",
  thirds: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  quarters: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
};

const GAP_CLASSES: Record<GridGap, string> = {
  none: "gap-0",
  sm: "gap-3 md:gap-4",
  md: "gap-4 lg:gap-6",
  lg: "gap-6 lg:gap-8",
};

/**
 * Neo-Brutalist grid primitive supporting the 4/8/12 responsive grid,
 * asymmetric layouts, and modular bento compositions.
 */
export function Grid({
  as: Component = "div",
  variant = "responsive",
  gap = "md",
  className,
  children,
  ...props
}: GridProps) {
  return (
    <Component
      className={cn("grid", VARIANT_CLASSES[variant], GAP_CLASSES[gap], className)}
      {...props}
    >
      {children}
    </Component>
  );
}
