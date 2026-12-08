import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "inverse" | "ghost";
export type ButtonSize = "sm" | "md" | "lg" | "icon";

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  showArrow?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  loading?: boolean;
  loadingLabel?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  className?: string;
  children?: ReactNode;
}

type NativeButtonProps = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    href?: undefined;
    external?: never;
  };

type LinkButtonProps = ButtonBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps> & {
    href: string;
    external?: boolean;
  };

export type ButtonProps = NativeButtonProps | LinkButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: [
    "bg-accent text-text-inverse border-2 border-border-strong shadow-brutal-sm-white",
    "hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-text-primary hover:text-text-inverse hover:border-accent hover:shadow-brutal-md-red",
    "active:translate-x-[2px] active:translate-y-[2px] active:shadow-none active:bg-accent-hover",
  ].join(" "),
  secondary: [
    "bg-transparent text-text-primary border-2 border-border-strong shadow-none",
    "hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-text-primary hover:text-text-inverse hover:border-border-strong hover:shadow-brutal-sm-red",
    "active:translate-x-[2px] active:translate-y-[2px] active:shadow-none",
  ].join(" "),
  inverse: [
    "bg-text-primary text-text-inverse border-2 border-bg-deep shadow-brutal-sm-red",
    "hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-accent hover:text-text-inverse hover:border-border-strong hover:shadow-brutal-md-white",
    "active:translate-x-[2px] active:translate-y-[2px] active:shadow-none",
  ].join(" "),
  ghost: [
    "bg-transparent text-text-primary border border-transparent px-1",
    "hover:text-accent",
    "active:translate-y-[1px]",
  ].join(" "),
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-9 px-3.5 py-2 text-xs tracking-[0.12em] gap-2",
  md: "min-h-11 px-5 py-2.5 text-xs tracking-[0.14em] gap-2.5",
  lg: "min-h-13 px-7 py-3.5 text-sm tracking-[0.14em] gap-3",
  icon: "h-11 w-11 p-0",
};

const ICON_SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-3.5 w-3.5",
  md: "h-4 w-4",
  lg: "h-4 w-4",
  icon: "h-4 w-4",
};

function isExternalHref(href: string, explicitExternal?: boolean): boolean {
  if (explicitExternal !== undefined) return explicitExternal;
  return href.startsWith("http://") || href.startsWith("https://") || href.startsWith("mailto:");
}

/**
 * Accessible Neo-Brutalist action button supporting semantic <button>, Next <Link>,
 * and external <a> rendering with intentional hover inversion and offset shadows.
 */
export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    showArrow = false,
    leftIcon,
    rightIcon,
    loading = false,
    loadingLabel = "Loading",
    disabled = false,
    fullWidth = false,
    className,
    children,
  } = props;

  const isDisabled = disabled || loading;
  const iconClass = ICON_SIZE_CLASSES[size];

  const classes = cn(
    "group/btn relative inline-flex items-center justify-center rounded-none font-display font-bold uppercase select-none whitespace-nowrap",
    "transition-brutal focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    size === "icon" && variant === "ghost" && "h-10 w-10 p-0",
    fullWidth && "w-full",
    isDisabled && "pointer-events-none opacity-45 shadow-none",
    className
  );

  const content = (
    <>
      {loading ? (
        <>
          <Loader2 className={cn(iconClass, "animate-spin shrink-0")} aria-hidden="true" />
          {size !== "icon" && <span>{loadingLabel}</span>}
          {size === "icon" && <span className="sr-only">{loadingLabel}</span>}
        </>
      ) : (
        <>
          {leftIcon && <span className="inline-flex shrink-0 items-center">{leftIcon}</span>}
          {children && <span>{children}</span>}
          {rightIcon && <span className="inline-flex shrink-0 items-center">{rightIcon}</span>}
          {showArrow && (
            <ArrowUpRight
              aria-hidden="true"
              className={cn(
                iconClass,
                "shrink-0 transition-transform duration-150 ease-out group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
              )}
            />
          )}
        </>
      )}

      {variant === "ghost" && size !== "icon" && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1 left-0 h-[2px] w-full origin-left scale-x-0 bg-accent transition-transform duration-200 ease-out group-hover/btn:scale-x-100"
        />
      )}
    </>
  );

  if ("href" in props && props.href !== undefined) {
    const {
      href,
      external,
      variant: _v,
      size: _s,
      showArrow: _sa,
      leftIcon: _li,
      rightIcon: _ri,
      loading: _l,
      loadingLabel: _ll,
      disabled: _d,
      fullWidth: _fw,
      className: _cn,
      children: _ch,
      ...anchorProps
    } = props;

    void _v;
    void _s;
    void _sa;
    void _li;
    void _ri;
    void _l;
    void _ll;
    void _d;
    void _fw;
    void _cn;
    void _ch;

    if (isDisabled) {
      return (
        <span
          role="link"
          aria-disabled="true"
          aria-busy={loading || undefined}
          className={classes}
        >
          {content}
        </span>
      );
    }

    if (isExternalHref(href, external)) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          {...anchorProps}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...anchorProps}>
        {content}
      </Link>
    );
  }

  const {
    type = "button",
    variant: _v,
    size: _s,
    showArrow: _sa,
    leftIcon: _li,
    rightIcon: _ri,
    loading: _l,
    loadingLabel: _ll,
    disabled: _d,
    fullWidth: _fw,
    className: _cn,
    children: _ch,
    ...buttonProps
  } = props;

  void _v;
  void _s;
  void _sa;
  void _li;
  void _ri;
  void _l;
  void _ll;
  void _d;
  void _fw;
  void _cn;
  void _ch;

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={classes}
      {...buttonProps}
    >
      {content}
    </button>
  );
}
