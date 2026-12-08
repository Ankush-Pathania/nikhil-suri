import { useId, type Ref, type SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  helperText?: string;
  error?: string;
  options: SelectOption[];
  placeholder?: string;
  radius?: "none" | "xs" | "sm";
  containerClassName?: string;
  ref?: Ref<HTMLSelectElement>;
}

const RADIUS_CLASS = {
  none: "rounded-none",
  xs: "rounded-[var(--radius-xs)]",
  sm: "rounded-[var(--radius-sm)]",
} as const;

/**
 * Accessible Neo-Brutalist native select control with custom chevron and dark options.
 */
export function Select({
  label,
  helperText,
  error,
  options,
  placeholder,
  radius = "none",
  id,
  required,
  disabled,
  className,
  containerClassName,
  ref,
  defaultValue,
  value,
  ...props
}: SelectProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const helperId = `${selectId}-helper`;
  const errorId = `${selectId}-error`;
  const describedBy = [error ? errorId : null, helperText ? helperId : null]
    .filter(Boolean)
    .join(" ") || undefined;

  return (
    <div className={cn("flex w-full flex-col gap-2", containerClassName)}>
      {label && (
        <label
          htmlFor={selectId}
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

      <div className="relative w-full">
        <select
          ref={ref}
          id={selectId}
          required={required}
          disabled={disabled}
          value={value}
          defaultValue={value === undefined ? (defaultValue ?? (placeholder ? "" : undefined)) : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            "min-h-11 w-full appearance-none border-2 bg-surface py-2.5 pl-3.5 pr-10 font-sans text-sm text-text-primary transition-brutal",
            RADIUS_CLASS[radius],
            error
              ? "border-error shadow-brutal-sm-red"
              : "border-border focus:border-border-strong focus:shadow-brutal-sm-red",
            "focus:outline-none disabled:cursor-not-allowed disabled:opacity-50",
            className
          )}
          {...props}
        >
          {placeholder && (
            <option value="" disabled className="bg-surface text-text-secondary">
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
              className="bg-surface text-text-primary"
            >
              {option.label}
            </option>
          ))}
        </select>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 flex w-10 items-center justify-center border-l border-border text-text-primary"
        >
          <ChevronDown className="h-4 w-4" />
        </span>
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
