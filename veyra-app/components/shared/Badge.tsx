import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant =
  | "rose"
  | "beige"
  | "champagne"
  | "burgundy"
  | "espresso"
  | "sage"
  | "amber"
  | "berry"
  | "outline"
  | "outlineLight";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: "sm" | "md";
}

const variantStyles: Record<BadgeVariant, string> = {
  rose: "bg-rose-veil text-burgundy border-rose-light/60",
  beige: "bg-champagne-soft text-charcoal border-champagne",
  champagne: "bg-champagne text-espresso border-sand/60",
  burgundy: "bg-burgundy text-ivory border-burgundy",
  espresso: "bg-espresso text-ivory border-espresso",
  sage: "bg-sage-soft text-sage border-sage/20",
  amber: "bg-amber-soft text-amber border-amber/20",
  berry: "bg-crimson-soft text-crimson border-crimson/20",
  outline: "bg-transparent text-charcoal border-sand",
  outlineLight: "bg-transparent text-champagne border-champagne/40",
};

const sizeStyles = {
  sm: "px-2.5 py-0.5 text-[10px] tracking-[0.14em] uppercase",
  md: "px-3 py-1 text-[10px] tracking-[0.16em] uppercase",
};

export function Badge({
  variant = "beige",
  size = "sm",
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 border font-medium whitespace-nowrap",
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
      {...props}
    />
  );
}
