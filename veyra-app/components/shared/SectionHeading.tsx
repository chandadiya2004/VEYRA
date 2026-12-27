import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  size?: "md" | "lg";
  action?: ReactNode;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  size = "md",
  action,
  className,
}: SectionHeadingProps) {
  const centered = align === "center";
  const isLight = tone === "light";

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        centered
          ? "items-center text-center"
          : "sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
    >
      <div className={cn("max-w-2xl", centered && "mx-auto")}>
        {eyebrow && (
          <p
            className={cn(
              "label-caps mb-3 inline-flex items-center gap-3",
              isLight ? "text-rose-light" : "text-burgundy",
            )}
          >
            <span
              className={cn(
                "h-px w-6",
                isLight ? "bg-rose-light/70" : "bg-rose",
              )}
              aria-hidden="true"
            />
            {eyebrow}
          </p>
        )}
        <h2
          className={cn(
            "font-display font-medium tracking-tight",
            isLight ? "text-ivory" : "text-espresso",
            size === "lg"
              ? "text-4xl leading-[1.04] sm:text-5xl lg:text-[3.5rem]"
              : "text-3xl leading-[1.08] sm:text-4xl lg:text-[2.75rem]",
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              "mt-3.5 text-sm leading-relaxed sm:text-base",
              isLight ? "text-champagne/80" : "text-umber",
            )}
          >
            {description}
          </p>
        )}
      </div>
      {action && !centered && <div className="shrink-0">{action}</div>}
    </div>
  );
}
