import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type TypographyVariant =
  | "display-xl"
  | "display-l"
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "body-lg"
  | "body"
  | "body-sm"
  | "caption"
  | "mono-label";

export type TypographyTone =
  | "primary"
  | "secondary"
  | "muted"
  | "accent"
  | "inverse"
  | "inherit";

export interface TypographyProps extends HTMLAttributes<HTMLElement> {
  variant?: TypographyVariant;
  as?: ElementType;
  tone?: TypographyTone;
  uppercase?: boolean;
  /** Wraps text in a signature Neo-Brutalist red rectangular highlight block. */
  highlight?: boolean;
  tabular?: boolean;
  children: ReactNode;
}

const DEFAULT_ELEMENT: Record<TypographyVariant, ElementType> = {
  "display-xl": "h1",
  "display-l": "h1",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  "body-lg": "p",
  body: "p",
  "body-sm": "p",
  caption: "span",
  "mono-label": "span",
};

const VARIANT_CLASSES: Record<TypographyVariant, string> = {
  "display-xl": "type-display-xl",
  "display-l": "type-display-l",
  h1: "type-h1",
  h2: "type-h2",
  h3: "type-h3",
  h4: "type-h4",
  "body-lg": "type-body-lg",
  body: "type-body",
  "body-sm": "type-body-sm",
  caption: "type-caption",
  "mono-label": "type-mono-label",
};

const TONE_CLASSES: Record<TypographyTone, string> = {
  primary: "text-text-primary",
  secondary: "text-text-secondary",
  muted: "text-text-muted",
  accent: "text-accent",
  inverse: "text-text-inverse",
  inherit: "text-inherit",
};

/**
 * Semantic typography component mapped to the responsive clamp() scale.
 */
export function Typography({
  variant = "body",
  as,
  tone = "primary",
  uppercase,
  highlight = false,
  tabular = false,
  className,
  children,
  ...props
}: TypographyProps) {
  const Component = as ?? DEFAULT_ELEMENT[variant];

  return (
    <Component
      className={cn(
        VARIANT_CLASSES[variant],
        highlight
          ? "inline-block bg-accent px-2 py-0.5 text-text-inverse"
          : TONE_CLASSES[tone],
        uppercase === true && "uppercase",
        uppercase === false && "normal-case",
        tabular && "tabular-nums",
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
