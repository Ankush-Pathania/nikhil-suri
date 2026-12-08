import type { HTMLAttributes, ReactNode } from "react";
import { cn, formatSectionIndex } from "@/lib/utils";
import { BrutalCard, type BrutalCardVariant } from "./BrutalCard";
import { Badge, type BadgeVariant } from "./Badge";

export interface StatCardProps extends HTMLAttributes<HTMLDivElement> {
  label: string;
  value: string | number;
  unit?: string;
  delta?: string;
  deltaTone?: "neutral" | "success" | "warning" | "error" | "info";
  caption?: string;
  index?: number | string;
  variant?: BrutalCardVariant;
  crosshairs?: boolean;
  icon?: ReactNode;
}

const DELTA_BADGE_MAP: Record<NonNullable<StatCardProps["deltaTone"]>, BadgeVariant> = {
  neutral: "default",
  success: "success",
  warning: "warning",
  error: "error",
  info: "info",
};

/**
 * Reusable Neo-Brutalist metric container with tabular monospace metadata.
 * Accepts arbitrary labels and values without hardcoding portfolio figures.
 */
export function StatCard({
  label,
  value,
  unit,
  delta,
  deltaTone = "neutral",
  caption,
  index,
  variant = "dark",
  crosshairs = false,
  icon,
  className,
  ...props
}: StatCardProps) {
  const isLightSurface = variant === "red" || variant === "inverse";
  const formattedIndex = index !== undefined ? formatSectionIndex(index) : null;

  return (
    <BrutalCard
      variant={variant}
      padding="md"
      crosshairs={crosshairs}
      topAccent={variant === "dark"}
      className={cn("flex flex-col justify-between gap-6", className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          {formattedIndex && (
            <span
              className={cn(
                "type-mono-label block tabular-nums",
                isLightSurface ? "text-text-inverse/80" : "text-accent"
              )}
            >
              [{formattedIndex}]
            </span>
          )}
          <span
            className={cn(
              "type-mono-label block",
              isLightSurface ? "text-text-inverse" : "text-text-secondary"
            )}
          >
            {label}
          </span>
        </div>

        {icon && (
          <span
            aria-hidden="true"
            className={cn(
              "inline-flex h-8 w-8 shrink-0 items-center justify-center border",
              isLightSurface
                ? "border-bg-deep bg-bg-deep/10 text-text-inverse"
                : "border-border bg-bg text-accent"
            )}
          >
            {icon}
          </span>
        )}
      </div>

      <div className="space-y-3">
        <div className="flex items-baseline gap-2">
          <span className="type-h2 font-display font-bold tracking-tight tabular-nums">
            {value}
          </span>
          {unit && (
            <span
              className={cn(
                "type-mono-label",
                isLightSurface ? "text-text-inverse/85" : "text-text-secondary"
              )}
            >
              {unit}
            </span>
          )}
        </div>

        {(delta || caption) && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-current/15 pt-3">
            {delta && (
              <Badge
                size="sm"
                variant={isLightSurface ? "inverse" : DELTA_BADGE_MAP[deltaTone]}
              >
                {delta}
              </Badge>
            )}
            {caption && (
              <span
                className={cn(
                  "type-caption",
                  isLightSurface ? "text-text-inverse/80" : "text-text-secondary"
                )}
              >
                {caption}
              </span>
            )}
          </div>
        )}
      </div>
    </BrutalCard>
  );
}
