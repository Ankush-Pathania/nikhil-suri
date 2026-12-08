import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface MarqueeProps extends HTMLAttributes<HTMLDivElement> {
  items: string[];
  speedSeconds?: number;
  pauseOnHover?: boolean;
  reverse?: boolean;
  variant?: "dark" | "red" | "outlined";
  separator?: ReactNode;
}

const VARIANT_CLASSES = {
  dark: "bg-surface text-text-primary border-y border-border",
  red: "bg-accent text-text-inverse border-y-2 border-bg-deep",
  outlined: "bg-bg text-text-primary border-y-2 border-border-strong",
} as const;

/**
 * Pure CSS infinite horizontal Neo-Brutalist ticker/marquee.
 * Accessible to screen readers (duplicated track is aria-hidden) and respects reduced motion.
 */
export function Marquee({
  items,
  speedSeconds = 24,
  pauseOnHover = true,
  reverse = false,
  variant = "dark",
  separator,
  className,
  ...props
}: MarqueeProps) {
  const style = {
    "--marquee-duration": `${speedSeconds}s`,
  } as CSSProperties;

  const separatorNode = separator ?? (
    <span
      aria-hidden="true"
      className={cn(
        "inline-block h-2 w-2 shrink-0",
        variant === "red" ? "bg-bg-deep" : "bg-accent"
      )}
    />
  );

  const renderTrack = (ariaHidden: boolean) => (
    <div
      aria-hidden={ariaHidden || undefined}
      className="flex shrink-0 items-center gap-8 pr-8"
    >
      {items.map((item, idx) => (
        <span
          key={`${item}-${idx}`}
          className="inline-flex items-center gap-8 font-display text-sm font-bold uppercase tracking-[0.14em] whitespace-nowrap md:text-base"
        >
          <span>{item}</span>
          {separatorNode}
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={cn(
        "group relative w-full overflow-hidden py-3.5 select-none",
        VARIANT_CLASSES[variant],
        className
      )}
      {...props}
    >
      <div
        style={{
          ...style,
          animationDirection: reverse ? "reverse" : "normal",
        }}
        className={cn(
          "animate-brutal-marquee flex w-max motion-reduce:animate-none",
          pauseOnHover && "animate-brutal-marquee-pausable"
        )}
      >
        {renderTrack(false)}
        {renderTrack(true)}
      </div>
    </div>
  );
}
