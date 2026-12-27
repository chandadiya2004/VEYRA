import Link from "next/link";
import { cn } from "@/lib/utils";

export interface LogoProps {
  href?: string;
  size?: "sm" | "md" | "lg";
  tone?: "dark" | "light";
  showTagline?: boolean;
  className?: string;
}

const sizeMap = {
  sm: { mark: "h-7 w-7", word: "text-[22px] tracking-[0.26em]" },
  md: { mark: "h-8 w-8", word: "text-[26px] tracking-[0.28em]" },
  lg: { mark: "h-10 w-10", word: "text-[34px] tracking-[0.3em]" },
};

export function Logo({
  href = "/",
  size = "md",
  tone = "dark",
  showTagline = false,
  className,
}: LogoProps) {
  const styles = sizeMap[size];
  const isLight = tone === "light";

  const content = (
    <span className={cn("inline-flex items-center gap-3 select-none", className)}>
      <span
        className={cn(
          "inline-flex shrink-0 items-center justify-center border transition-colors",
          isLight
            ? "border-rose-light/50 bg-burgundy/40 text-rose-light"
            : "border-burgundy/25 bg-burgundy text-ivory",
          styles.mark,
        )}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 6l7 13L19 6" />
          <path d="M12 4.5v2" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display font-medium uppercase",
            isLight ? "text-ivory" : "text-espresso",
            styles.word,
          )}
        >
          Veyra
        </span>
        {showTagline && (
          <span
            className={cn(
              "mt-1 text-[9px] font-medium uppercase tracking-[0.3em]",
              isLight ? "text-rose-light/85" : "text-umber",
            )}
          >
            Beauty Studio
          </span>
        )}
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      className="focus-ring inline-flex transition-opacity hover:opacity-80"
      aria-label="VEYRA Home"
    >
      {content}
    </Link>
  );
}
