import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Button, type ButtonProps, type ButtonVariant } from "./Button";

export type IconButtonSize = "sm" | "md" | "lg";

type BaseIconProps = {
  "aria-label": string;
  variant?: ButtonVariant;
  size?: IconButtonSize;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
};

export type IconButtonProps =
  | (BaseIconProps &
      Omit<
        Extract<ButtonProps, { href?: undefined }>,
        keyof BaseIconProps | "size"
      >)
  | (BaseIconProps &
      Omit<
        Extract<ButtonProps, { href: string }>,
        keyof BaseIconProps | "size"
      >);

const ICON_BOX_SIZE: Record<IconButtonSize, string> = {
  sm: "h-9 w-9",
  md: "h-11 w-11",
  lg: "h-13 w-13",
};

/**
 * Accessible square Neo-Brutalist icon-only button or link requiring an aria-label.
 */
export function IconButton({
  size = "md",
  className,
  children,
  ...rest
}: IconButtonProps) {
  return (
    <Button
      size="icon"
      className={cn(ICON_BOX_SIZE[size], className)}
      {...(rest as ButtonProps)}
    >
      {children}
    </Button>
  );
}
