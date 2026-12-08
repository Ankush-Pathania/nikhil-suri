import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type DividerVariant = "subtle" | "strong" | "accent" | "dashed";
export type DividerOrientation = "horizontal" | "vertical";

export interface DividerProps extends HTMLAttributes<HTMLDivElement> {
  variant?: DividerVariant;
  orientation?: DividerOrientation;
  label?: string;
  crosshairs?: boolean;
}

const HORIZONTAL_VARIANT: Record<DividerVariant, string> = {
  subtle: "border-t border-border",
  strong: "border-t-2 border-border-strong",
  accent: "border-t-2 border-accent",
  dashed: "border-t border-dashed border-border",
};

const VERTICAL_VARIANT: Record<DividerVariant, string> = {
  subtle: "border-l border-border",
  strong: "border-l-2 border-border-strong",
  accent: "border-l-2 border-accent",
  dashed: "border-l border-dashed border-border",
};

/**
 * Editorial divider with optional monospaced technical label and corner crosshairs.
 */
export function Divider({
  variant = "subtle",
  orientation = "horizontal",
  label,
  crosshairs = false,
  className,
  ...props
}: DividerProps) {
  if (orientation === "vertical") {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        className={cn("inline-block h-full min-h-6 w-0 self-stretch", VERTICAL_VARIANT[variant], className)}
        {...props}
      />
    );
  }

  return (
    <div
      role="separator"
      aria-orientation="horizontal"
      className={cn("relative flex w-full items-center gap-3", className)}
      {...props}
    >
      {crosshairs && (
        <span
          aria-hidden="true"
          className="font-mono text-xs leading-none text-accent select-none"
        >
          +
        </span>
      )}

      <span className={cn("h-0 flex-1", HORIZONTAL_VARIANT[variant])} />

      {label && (
        <>
          <span className="type-mono-label shrink-0 text-text-secondary">
            {label}
          </span>
          <span className={cn("h-0 flex-1", HORIZONTAL_VARIANT[variant])} />
        </>
      )}

      {crosshairs && (
        <span
          aria-hidden="true"
          className="font-mono text-xs leading-none text-accent select-none"
        >
          +
        </span>
      )}
    </div>
  );
}
