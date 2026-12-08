import { useId, type InputHTMLAttributes, type ReactNode, type Ref } from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  leftAddon?: ReactNode;
  rightAddon?: ReactNode;
  radius?: "none" | "xs" | "sm";
  containerClassName?: string;
  ref?: Ref<HTMLInputElement>;
}

const RADIUS_CLASS = {
  none: "rounded-none",
  xs: "rounded-[var(--radius-xs)]",
  sm: "rounded-[var(--radius-sm)]",
} as const;

/**
 * Accessible Neo-Brutalist text input with monospace label, hard focus state, and error feedback.
 */
export function Input({
  label,
  helperText,
  error,
  leftAddon,
  rightAddon,
  radius = "none",
  id,
  required,
  disabled,
  className,
  containerClassName,
  ref,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helperId = `${inputId}-helper`;
  const errorId = `${inputId}-error`;
  const describedBy = [error ? errorId : null, helperText ? helperId : null]
    .filter(Boolean)
    .join(" ") || undefined;

  return (
    <div className={cn("flex w-full flex-col gap-2", containerClassName)}>
      {label && (
        <label
          htmlFor={inputId}
          className="type-mono-label flex items-center justify-between text-text-primary"
        >
          <span>
            {label}
            {required && (
              <span aria-hidden="true" className="ml-1 text-accent">
                *
              </span>
            )}
          </span>
        </label>
      )}

      <div
        className={cn(
          "relative flex w-full items-center border-2 bg-surface transition-brutal",
          RADIUS_CLASS[radius],
          error
            ? "border-error shadow-brutal-sm-red"
            : "border-border focus-within:border-border-strong focus-within:shadow-brutal-sm-red",
          disabled && "cursor-not-allowed opacity-50"
        )}
      >
        {leftAddon && (
          <span className="flex shrink-0 items-center border-r border-border px-3 font-mono text-xs text-text-secondary select-none">
            {leftAddon}
          </span>
        )}

        <input
          ref={ref}
          id={inputId}
          required={required}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            "min-h-11 w-full bg-transparent px-3.5 py-2.5 font-sans text-sm text-text-primary placeholder:text-text-secondary/70",
            "focus:outline-none disabled:cursor-not-allowed",
            className
          )}
          {...props}
        />

        {rightAddon && (
          <span className="flex shrink-0 items-center border-l border-border px-3 font-mono text-xs text-text-secondary select-none">
            {rightAddon}
          </span>
        )}
      </div>

      {error && (
        <p id={errorId} role="alert" className="type-caption text-error">
          {error}
        </p>
      )}

      {helperText && !error && (
        <p id={helperId} className="type-caption text-text-secondary">
          {helperText}
        </p>
      )}
    </div>
  );
}
