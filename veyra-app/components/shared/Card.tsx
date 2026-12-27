import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type CardTone =
  | "default"
  | "muted"
  | "elevated"
  | "interactive"
  | "burgundy"
  | "espresso"
  | "blush";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  tone?: CardTone;
  padding?: "none" | "sm" | "md" | "lg";
}

const toneStyles: Record<CardTone, string> = {
  default: "bg-alabaster border border-champagne",
  muted: "bg-champagne-soft/75 border border-transparent",
  elevated: "bg-alabaster shadow-[0_12px_40px_rgba(33,23,25,0.06)]",
  interactive:
    "bg-alabaster border border-champagne/80 transition-all duration-300 hover:border-rose/60 hover:shadow-[0_16px_44px_rgba(33,23,25,0.08)]",
  burgundy: "bg-burgundy text-ivory border border-burgundy-soft/40",
  espresso: "bg-espresso text-ivory border border-ivory/10",
  blush: "bg-rose-veil/70 border border-rose-light/40",
};

const paddingStyles = {
  none: "",
  sm: "p-5",
  md: "p-6 sm:p-7",
  lg: "p-7 sm:p-9",
};

export function Card({
  tone = "default",
  padding = "md",
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(toneStyles[tone], paddingStyles[padding], className)}
      {...props}
    />
  );
}

export function CardHeader({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)} {...props} />
  );
}

export function CardTitle({
  className,
  ...props
}: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        "font-display text-2xl font-medium leading-tight tracking-tight",
        className,
      )}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn("text-sm leading-relaxed text-umber", className)} {...props} />
  );
}

export function CardContent({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mt-5", className)} {...props} />;
}

export function CardFooter({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-champagne pt-4",
        className,
      )}
      {...props}
    />
  );
}
