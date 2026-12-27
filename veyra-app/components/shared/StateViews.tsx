import type { ReactNode } from "react";
import { AlertCircle, Info, Loader2, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./Button";

export interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center border border-dashed border-sand bg-champagne-soft/45 px-6 py-16 text-center",
        className,
      )}
    >
      <div
        className="mb-5 inline-flex h-12 w-12 items-center justify-center border border-rose-light/70 bg-ivory text-burgundy"
        aria-hidden="true"
      >
        {icon ?? <Sparkles className="h-5 w-5" strokeWidth={1.5} />}
      </div>
      <h3 className="font-display text-3xl font-medium text-espresso">
        {title}
      </h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-umber">
        {description}
      </p>
      {action && <div className="mt-7">{action}</div>}
    </div>
  );
}

export interface LoadingStateProps {
  label?: string;
  description?: string;
  className?: string;
}

export function LoadingState({
  label = "Curating your studio…",
  description,
  className,
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex flex-col items-center justify-center border border-champagne bg-alabaster px-6 py-14 text-center",
        className,
      )}
    >
      <Loader2
        className="h-5 w-5 animate-spin text-burgundy"
        aria-hidden="true"
      />
      <p className="mt-4 text-xs uppercase tracking-[0.18em] text-espresso">
        {label}
      </p>
      {description && (
        <p className="mt-1.5 text-xs text-umber">{description}</p>
      )}
    </div>
  );
}

export interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
  className?: string;
}

export function ErrorState({
  title = "Unable to load",
  message,
  onRetry,
  retryLabel = "Try again",
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-center justify-center border border-crimson/25 bg-crimson-soft/60 px-6 py-12 text-center",
        className,
      )}
    >
      <div
        className="mb-3 inline-flex h-11 w-11 items-center justify-center border border-crimson/25 bg-ivory text-crimson"
        aria-hidden="true"
      >
        <AlertCircle className="h-5 w-5" strokeWidth={1.5} />
      </div>
      <h3 className="font-display text-2xl font-medium text-espresso">
        {title}
      </h3>
      <p className="mt-1.5 max-w-md text-sm leading-relaxed text-charcoal">
        {message}
      </p>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry} className="mt-6">
          {retryLabel}
        </Button>
      )}
    </div>
  );
}

export interface SampleDataBannerProps {
  message?: string;
  tone?: "light" | "dark";
  className?: string;
}

export function SampleDataBanner({
  message = "Studio preview: Sample data is displayed while the Python FastAPI backend is not connected. These are not live AI-generated results.",
  tone = "light",
  className,
}: SampleDataBannerProps) {
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "flex items-center gap-3 border-l-2 px-4 py-3 text-xs leading-relaxed",
        isDark
          ? "border-rose-light bg-espresso-soft text-champagne/85"
          : "border-burgundy bg-champagne-soft/80 text-charcoal",
        className,
      )}
      role="note"
    >
      <Info
        className={cn(
          "h-3.5 w-3.5 shrink-0",
          isDark ? "text-rose-light" : "text-burgundy",
        )}
        aria-hidden="true"
      />
      <span>{message}</span>
    </div>
  );
}
