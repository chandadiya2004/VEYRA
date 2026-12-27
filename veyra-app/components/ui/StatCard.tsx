import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface StatCardProps {
  label: string;
  value: string | number;
  helper?: string;
  icon?: ReactNode;
  href?: string;
  accent?: "default" | "burgundy" | "warning" | "sage";
  className?: string;
}

export function StatCard({
  label,
  value,
  helper,
  icon,
  href,
  accent = "default",
  className,
}: StatCardProps) {
  const accentBorder = {
    default: "border-t-champagne",
    burgundy: "border-t-burgundy",
    warning: "border-t-amber",
    sage: "border-t-sage",
  }[accent];

  const inner = (
    <div
      className={cn(
        "group flex h-full flex-col justify-between border border-champagne border-t-2 bg-alabaster p-5 transition-all duration-200 hover:shadow-[0_12px_32px_rgba(33,23,25,0.06)]",
        accentBorder,
        className,
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-umber">
          {label}
        </p>
        {icon && (
          <span className="text-burgundy/80 transition-transform group-hover:scale-105">
            {icon}
          </span>
        )}
      </div>
      <div className="mt-4">
        <p className="font-display text-3xl font-medium leading-none text-espresso sm:text-[2.1rem]">
          {value}
        </p>
        {(helper || href) && (
          <div className="mt-2.5 flex items-center justify-between gap-2">
            {helper && <span className="text-xs text-umber">{helper}</span>}
            {href && (
              <ArrowUpRight
                className="ml-auto h-3.5 w-3.5 text-rose transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.6}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );

  return href ? <Link href={href}>{inner}</Link> : inner;
}
