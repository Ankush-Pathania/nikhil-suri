import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container, type ContainerSize } from "./Container";

export type SectionSurface = "default" | "deep" | "surface" | "elevated";
export type SectionSpacing = "default" | "compact" | "none";
export type SectionTexture = "none" | "grid" | "dense";

export interface SectionWrapperProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  surface?: SectionSurface;
  spacing?: SectionSpacing;
  texture?: SectionTexture;
  grain?: boolean;
  borderTop?: boolean;
  borderBottom?: boolean;
  crosshairs?: boolean;
  contained?: boolean;
  containerSize?: ContainerSize;
  children: ReactNode;
}

const SURFACE_CLASSES: Record<SectionSurface, string> = {
  default: "bg-bg text-text-primary",
  deep: "bg-bg-deep text-text-primary",
  surface: "bg-surface text-text-primary",
  elevated: "bg-surface-elevated text-text-primary",
};

const SPACING_CLASSES: Record<SectionSpacing, string> = {
  default: "section-space",
  compact: "section-space-compact",
  none: "py-0",
};

const TEXTURE_CLASSES: Record<SectionTexture, string> = {
  none: "",
  grid: "bg-brutal-grid",
  dense: "bg-brutal-grid-dense",
};

/**
 * Structural section wrapper providing consistent vertical rhythm,
 * surface hierarchy, subtle architectural textures, and optional container framing.
 */
export function SectionWrapper({
  as: Component = "section",
  surface = "default",
  spacing = "default",
  texture = "none",
  grain = false,
  borderTop = false,
  borderBottom = false,
  crosshairs = false,
  contained = true,
  containerSize = "default",
  className,
  children,
  ...props
}: SectionWrapperProps) {
  return (
    <Component
      className={cn(
        "relative overflow-x-clip",
        SURFACE_CLASSES[surface],
        SPACING_CLASSES[spacing],
        TEXTURE_CLASSES[texture],
        borderTop && "border-t border-border",
        borderBottom && "border-b border-border",
        className
      )}
      {...props}
    >
      {grain && (
        <div
          aria-hidden="true"
          className="bg-brutal-grain pointer-events-none absolute inset-0 opacity-75"
        />
      )}

      {crosshairs && (
        <div aria-hidden="true" className="pointer-events-none">
          <span className="absolute left-3 top-3 font-mono text-xs leading-none text-accent select-none">
            +
          </span>
          <span className="absolute right-3 top-3 font-mono text-xs leading-none text-accent select-none">
            +
          </span>
          <span className="absolute bottom-3 left-3 font-mono text-xs leading-none text-accent select-none">
            +
          </span>
          <span className="absolute bottom-3 right-3 font-mono text-xs leading-none text-accent select-none">
            +
          </span>
        </div>
      )}

      <div className="relative z-10">
        {contained ? (
          <Container size={containerSize}>{children}</Container>
        ) : (
          children
        )}
      </div>
    </Component>
  );
}
