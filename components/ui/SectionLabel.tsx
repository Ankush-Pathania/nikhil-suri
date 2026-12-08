import type { HTMLAttributes } from "react";
import { cn, formatSectionIndex } from "@/lib/utils";

export type SectionLabelVariant = "default" | "red" | "boxed";

export interface SectionLabelProps extends HTMLAttributes<HTMLDivElement> {
  index?: number | string;
  label: string;
  meta?: string;
  variant?: SectionLabelVariant;
  showCrosshair?: boolean;
}

/**
 * Numbered Neo-Brutalist technical section marker with optional right-aligned metadata.
 */
export function SectionLabel({
  index,
  label,
  meta,
  variant = "default",
  showCrosshair = false,
  className,
  ...props
}: SectionLabelProps) {
  const formattedIndex = index !== undefined ? formatSectionIndex(index) : null;

  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3",
        variant === "boxed" && "border border-border-strong bg-surface px-3 py-2",
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-3">
        {showCrosshair ? (
          <span
            aria-hidden="true"
            className="font-mono text-xs font-bold leading-none text-accent select-none"
          >
            +
          </span>
        ) : (
          <span
            aria-hidden="true"
            className={cn(
              "inline-block h-2.5 w-2.5 shrink-0",
              variant === "red" ? "bg-border-strong" : "bg-accent"
            )}
          />
        )}

        <div className="type-mono-label flex items-center gap-2">
          {formattedIndex && (
            <span
              className={cn(
                "px-1.5 py-0.5 font-semibold tabular-nums",
                variant === "red"
                  ? "bg-accent text-text-inverse"
                  : "bg-surface-elevated text-accent"
              )}
            >
              [{formattedIndex}]
            </span>
          )}
          <span className="text-text-primary">{label}</span>
        </div>
      </div>

      {meta && (
        <span className="type-mono-label text-text-secondary tabular-nums">
          {meta}
        </span>
      )}
    </div>
  );
}
