import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant =
  | "default"
  | "red"
  | "outlined"
  | "inverse"
  | "success"
  | "warning"
  | "error"
  | "info";

export type BadgeSize = "sm" | "md";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  /** Renders a sharp square indicator instead of a rounded dot. */
  indicator?: boolean;
  /** Allows optional 2px functional radius when needed; defaults to sharp 0px. */
  radius?: "none" | "xs";
  children: ReactNode;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  default: "bg-surface-elevated text-text-primary border border-border",
  red: "bg-accent text-text-inverse border border-bg-deep font-semibold",
  outlined: "bg-transparent text-text-primary border border-border-strong",
  inverse: "bg-text-primary text-text-inverse border border-bg-deep font-semibold",
  success: "bg-surface text-success border border-success",
  warning: "bg-surface text-warning border border-warning",
  error: "bg-surface text-error border border-error",
  info: "bg-surface text-info border border-info",
};

const INDICATOR_CLASSES: Record<BadgeVariant, string> = {
  default: "bg-accent",
  red: "bg-text-inverse",
  outlined: "bg-accent",
  inverse: "bg-accent",
  success: "bg-success",
  warning: "bg-warning",
  error: "bg-error",
  info: "bg-info",
};

const SIZE_CLASSES: Record<BadgeSize, string> = {
  sm: "px-2 py-0.5 text-[11px] leading-tight gap-1.5",
  md: "px-2.5 py-1 text-xs leading-tight gap-2",
};

/**
 * Sharp rectangular technical tag and status badge.
 */
export function Badge({
  variant = "default",
  size = "md",
  indicator = false,
  radius = "none",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center font-mono uppercase tracking-[0.1em] whitespace-nowrap select-none",
        radius === "xs" ? "rounded-[var(--radius-xs)]" : "rounded-none",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
      {...props}
    >
      {indicator && (
        <span
          aria-hidden="true"
          className={cn("inline-block h-1.5 w-1.5 shrink-0", INDICATOR_CLASSES[variant])}
        />
      )}
      {children}
    </span>
  );
}
