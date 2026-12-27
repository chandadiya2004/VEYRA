import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * shadcn/ui standard class-name merger using clsx + tailwind-merge.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Returns up to two uppercase initials from a full name.
 */
export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "V";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/**
 * Deterministic SSR-safe ISO date formatting (never reads current clock).
 */
export function formatDisplayDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

/**
 * Format currency in INR (₹) cleanly with tabular readability.
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Formats file size in human-readable units.
 */
export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function formatLabel(value: string): string {
  return value
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

/**
 * Computes product expiry bucket against a fixed reference date (SSR-safe).
 */
export function getExpiryStatus(
  expiryDate?: string,
  referenceDateIso = "2026-12-27",
): "safe" | "expiring_soon" | "expired" | "unknown" {
  if (!expiryDate) return "unknown";
  const normalized = expiryDate.length === 7 ? `${expiryDate}-28` : expiryDate;
  const exp = new Date(normalized).getTime();
  const ref = new Date(referenceDateIso).getTime();
  if (Number.isNaN(exp)) return "unknown";
  const days = Math.round((exp - ref) / (1000 * 60 * 60 * 24));
  if (days < 0) return "expired";
  if (days <= 90) return "expiring_soon";
  return "safe";
}
