import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ContainerSize = "default" | "narrow" | "full";

export interface ContainerProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  size?: ContainerSize;
  /** Removes horizontal gutters when true (useful for full-bleed bands). */
  bleed?: boolean;
  children: ReactNode;
}

const SIZE_CLASSES: Record<ContainerSize, string> = {
  default: "max-w-[var(--container-max)]",
  narrow: "max-w-[1080px]",
  full: "max-w-none",
};

/**
 * Responsive layout container enforcing the 1440px max-width and
 * 64px / 32px / 20px breakpoint gutters.
 */
export function Container({
  as: Component = "div",
  size = "default",
  bleed = false,
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <Component
      className={cn(
        "mx-auto w-full",
        !bleed && "px-[var(--gutter-mobile)] md:px-[var(--gutter-tablet)] lg:px-[var(--gutter-desktop)]",
        SIZE_CLASSES[size],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
