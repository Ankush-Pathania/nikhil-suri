import { useId, type Ref, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
  radius?: "none" | "xs" | "sm";
  containerClassName?: string;
  ref?: Ref<HTMLTextAreaElement>;
}

const RADIUS_CLASS = {
  none: "rounded-none",
  xs: "rounded-[var(--radius-xs)]",
  sm: "rounded-[var(--radius-sm)]",
} as const;

/**
 * Accessible Neo-Brutalist multiline textarea with hard focus borders and validation feedback.
 */
export function Textarea({
  label,
  helperText,
  error,
  radius = "none",
  id,
  required,
  disabled,
  rows = 4,
  className,
  containerClassName,
  ref,
  ...props
}: TextareaProps) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;
  const helperId = `${textareaId}-helper`;
  const errorId = `${textareaId}-error`;
  const describedBy = [error ? errorId : null, helperText ? helperId : null]
    .filter(Boolean)
    .join(" ") || undefined;

  return (
    <div className={cn("flex w-full flex-col gap-2", containerClassName)}>
      {label && (
        <label
          htmlFor={textareaId}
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

      <textarea
        ref={ref}
        id={textareaId}
        rows={rows}
        required={required}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          "min-h-28 w-full resize-y border-2 bg-surface px-3.5 py-3 font-sans text-sm text-text-primary placeholder:text-text-secondary/70 transition-brutal",
          RADIUS_CLASS[radius],
          error
            ? "border-error shadow-brutal-sm-red"
            : "border-border focus:border-border-strong focus:shadow-brutal-sm-red",
          "focus:outline-none disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        {...props}
      />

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
