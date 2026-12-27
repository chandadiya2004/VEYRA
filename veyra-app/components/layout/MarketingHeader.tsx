"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo, buttonClasses } from "@/components/shared";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/#modules", label: "Features" },
  { href: "/dashboard", label: "Explore" },
  { href: "/artists", label: "Professionals" },
  { href: "/pricing", label: "Pricing" },
  { href: "/#about", label: "About" },
];

export interface MarketingHeaderProps {
  tone?: "dark" | "light";
}

export function MarketingHeader({ tone = "dark" }: MarketingHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const useLightText = tone === "dark" && !scrolled && !mobileOpen;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        scrolled || mobileOpen
          ? "border-b border-champagne bg-ivory/95 backdrop-blur-md py-3.5"
          : tone === "dark"
            ? "bg-transparent py-5"
            : "border-b border-champagne/70 bg-ivory/92 backdrop-blur-sm py-4",
      )}
    >
      <div className="mx-auto flex max-w-[1380px] items-center justify-between px-5 sm:px-10 lg:px-12">
        <Logo size="sm" tone={useLightText ? "light" : "dark"} />

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={cn(
                "text-[11px] font-medium uppercase tracking-[0.18em] transition-colors",
                useLightText
                  ? "text-champagne/90 hover:text-ivory"
                  : "text-charcoal hover:text-plum",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/login"
            className={cn(
              "px-3 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors",
              useLightText
                ? "text-ivory/90 hover:text-rose-light"
                : "text-plum hover:text-rose-hover",
            )}
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className={buttonClasses({
              variant: useLightText ? "ivory" : "primary",
              size: "sm",
            })}
          >
            Get Started
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className={cn(
            "inline-flex h-10 w-10 items-center justify-center md:hidden cursor-pointer",
            useLightText ? "text-ivory" : "text-plum",
          )}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-champagne bg-ivory px-6 py-6 md:hidden">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-xs font-medium uppercase tracking-[0.18em] text-plum"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2.5 border-t border-champagne pt-4">
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className={buttonClasses({ variant: "outline", size: "md", fullWidth: true })}
              >
                Sign In
              </Link>
              <Link
                href="/register"
                onClick={() => setMobileOpen(false)}
                className={buttonClasses({ variant: "primary", size: "md", fullWidth: true })}
              >
                Get Started
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
