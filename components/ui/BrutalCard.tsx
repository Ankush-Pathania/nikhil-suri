import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { ShadowSize, ShadowTone } from "@/lib/design-tokens";

export type BrutalCardVariant = "dark" | "outlined" | "red" | "inverse";
export type BrutalCardPadding = "none" | "sm" | "md" | "lg";

export interface BrutalCardProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  variant?: BrutalCardVariant;
  padding?: BrutalCardPadding;
  shadow?: ShadowSize;
  shadowTone?: ShadowTone;
  interactive?: boolean;
  crosshairs?: boolean;
  topAccent?: boolean;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<BrutalCardVariant, string> = {
  dark: "bg-surface text-text-primary border border-border",
  outlined: "bg-bg text-text-primary border-2 border-border-strong",
  red: "bg-accent text-text-inverse border-2 border-bg-deep",
  inverse: "bg-text-primary text-text-inverse border-2 border-bg-deep",
};

const PADDING_CLASSES: Record<BrutalCardPadding, string> = {
  none: "p-0",
  sm: "p-4 md:p-5",
  md: "p-6 md:p-8",
  lg: "p-8 md:p-10",
};

const SHADOW_MAP: Record<Exclude<ShadowSize, "none">, Record<ShadowTone, string>> = {
  sm: {
    black: "shadow-brutal-sm-black",
    white: "shadow-brutal-sm-white",
    red: "shadow-brutal-sm-red",
  },
  md: {
    black: "shadow-brutal-md-black",
    white: "shadow-brutal-md-white",
    red: "shadow-brutal-md-red",
  },
  lg: {
    black: "shadow-brutal-lg-black",
    white: "shadow-brutal-lg-white",
    red: "shadow-brutal-lg-red",
  },
};

const INTERACTIVE_CLASSES: Record<BrutalCardVariant, string> = {
  dark: "transition-brutal hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-border-strong hover:bg-surface-elevated hover:shadow-brutal-md-red",
  outlined: "transition-brutal hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-accent hover:shadow-brutal-md-white",
  red: "transition-brutal hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-brutal-md-white",
  inverse: "transition-brutal hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-md-red",
};

/**
 * Core Neo-Brutalist surface container supporting dark, outlined, red, and inverse modes.
 */
export function BrutalCard({
  as: Component = "div",
  variant = "dark",
  padding = "md",
  shadow = "none",
  shadowTone = "black",
  interactive = false,
  crosshairs = false,
  topAccent = false,
  className,
  children,
  ...props
}: BrutalCardProps) {
  return (
    <Component
      className={cn(
        "relative rounded-none",
        VARIANT_CLASSES[variant],
        PADDING_CLASSES[padding],
        shadow !== "none" && SHADOW_MAP[shadow][shadowTone],
        interactive && INTERACTIVE_CLASSES[variant],
        className
      )}
      {...props}
    >
      {topAccent && (
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-x-0 top-0 h-[3px]",
            variant === "red" ? "bg-bg-deep" : "bg-accent"
          )}
        />
      )}

      {crosshairs && (
        <div aria-hidden="true" className="pointer-events-none">
          <span
            className={cn(
              "absolute left-2 top-2 font-mono text-[11px] leading-none select-none",
              variant === "red" || variant === "inverse" ? "text-text-inverse" : "text-accent"
            )}
          >
            +
          </span>
          <span
            className={cn(
              "absolute right-2 top-2 font-mono text-[11px] leading-none select-none",
              variant === "red" || variant === "inverse" ? "text-text-inverse" : "text-accent"
            )}
          >
            +
          </span>
          <span
            className={cn(
              "absolute bottom-2 left-2 font-mono text-[11px] leading-none select-none",
              variant === "red" || variant === "inverse" ? "text-text-inverse" : "text-accent"
            )}
          >
            +
          </span>
          <span
            className={cn(
              "absolute bottom-2 right-2 font-mono text-[11px] leading-none select-none",
              variant === "red" || variant === "inverse" ? "text-text-inverse" : "text-accent"
            )}
          >
            +
          </span>
        </div>
      )}

      {children}
    </Component>
  );
}

export function BrutalCardHeader({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("mb-4 flex items-start justify-between gap-4", className)} {...props}>
      {children}
    </div>
  );
}

export function BrutalCardContent({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("space-y-3", className)} {...props}>
      {children}
    </div>
  );
}

export function BrutalCardFooter({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-current/20 pt-4", className)}
      {...props}
    >
      {children}
    </div>
  );
}
