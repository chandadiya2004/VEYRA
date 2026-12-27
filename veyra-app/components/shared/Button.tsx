import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "burgundy"
  | "ivory"
  | "outline"
  | "outlineLight"
  | "secondary"
  | "soft"
  | "ghost"
  | "danger";

export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-espresso text-ivory hover:bg-burgundy border border-transparent",
  burgundy:
    "bg-burgundy text-ivory hover:bg-burgundy-deep border border-transparent",
  ivory:
    "bg-ivory text-espresso hover:bg-champagne border border-transparent",
  outline:
    "bg-transparent text-espresso hover:bg-espresso hover:text-ivory border border-espresso/35 hover:border-espresso",
  outlineLight:
    "bg-transparent text-ivory hover:bg-ivory hover:text-espresso border border-ivory/40 hover:border-ivory",
  secondary:
    "bg-champagne-soft text-espresso hover:bg-champagne border border-sand",
  soft:
    "bg-rose-veil text-espresso hover:bg-rose-light/45 border border-rose-light/50",
  ghost:
    "bg-transparent text-charcoal hover:bg-champagne-soft hover:text-espresso border border-transparent",
  danger:
    "bg-crimson-soft text-crimson hover:bg-crimson hover:text-ivory border border-crimson/25",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-[11px] tracking-[0.14em] uppercase gap-2",
  md: "h-11 px-6 text-[11px] tracking-[0.16em] uppercase gap-2.5",
  lg: "h-13 px-8 text-xs tracking-[0.18em] uppercase gap-3",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
}: Pick<ButtonProps, "variant" | "size" | "fullWidth" | "className">) {
  return cn(
    "focus-ring inline-flex items-center justify-center whitespace-nowrap font-medium transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
    variantStyles[variant],
    sizeStyles[size],
    fullWidth && "w-full",
    className,
  );
}

export function Button({
  variant = "primary",
  size = "md",
  isLoading = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  disabled,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={buttonClasses({ variant, size, fullWidth, className })}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
      ) : (
        leftIcon && (
          <span className="inline-flex shrink-0" aria-hidden="true">
            {leftIcon}
          </span>
        )
      )}
      <span>{children}</span>
      {!isLoading && rightIcon && (
        <span className="inline-flex shrink-0" aria-hidden="true">
          {rightIcon}
        </span>
      )}
    </button>
  );
}
