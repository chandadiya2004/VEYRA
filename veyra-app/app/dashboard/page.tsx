"use client";

import { startTransition, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  Archive,
  ArrowRight,
  CalendarDays,
  Package,
  ScanFace,
  Sparkles,
  Wallet,
} from "lucide-react";
import { AppShell } from "@/components/layout";
import { DashboardCharts } from "@/components/dashboard/DashboardCharts";
import {
  Badge,
  SampleDataBanner,
  buttonClasses,
} from "@/components/shared";
import { PageMotion, StatCard } from "@/components/ui";
import {
  SAMPLE_EVENTS,
  SAMPLE_MONTHLY_SPENDING,
  SAMPLE_PRODUCTS,
  SAMPLE_PROFILE,
  SAMPLE_RECOMMENDATIONS,
} from "@/data/mock-data";
import {
  formatCurrency,
  formatDisplayDate,
  formatLabel,
  getExpiryStatus,
} from "@/lib/utils";

export default function DashboardPage() {
  const [dateLabel, setDateLabel] = useState("Sunday, December 27, 2026");

  useEffect(() => {
    startTransition(() => {
      setDateLabel(
        new Intl.DateTimeFormat("en-US", {
          weekday: "long",
          month: "long",
          day: "numeric",
          year: "numeric",
        }).format(new Date()),
      );
    });
  }, []);

  const expiringOrExpired = SAMPLE_PRODUCTS.filter((p) => {
    const status = getExpiryStatus(p.expiryDate);
    return status === "expired" || status === "expiring_soon";
  }).length;

  const decemberSpend = SAMPLE_MONTHLY_SPENDING.filter(
    (s) => s.month === "Dec",
  ).reduce((sum, item) => sum + item.amount, 0);

  const savedLooks = SAMPLE_RECOMMENDATIONS.filter((r) => r.isSaved).length;
  const recentProducts = SAMPLE_PRODUCTS.slice(0, 5);

  return (
    <AppShell>
      <PageMotion className="space-y-9 pb-10">
        {/* Welcome Editorial Studio Banner */}
        <section className="relative overflow-hidden bg-espresso text-ivory">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_25%,rgba(99,46,59,0.65),transparent_58%)]"
            aria-hidden="true"
          />
          <div className="relative grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="p-7 sm:p-10 lg:col-span-8">
              <p className="label-caps flex items-center gap-3 text-rose-light">
                <span className="h-px w-7 bg-rose-light/70" aria-hidden="true" />
                {dateLabel}
              </p>
              <h1 className="mt-4 font-display text-4xl font-light leading-[1.03] sm:text-5xl lg:text-[3.4rem]">
                Good morning,{" "}
                <span className="italic font-normal text-rose-light">
                  {SAMPLE_PROFILE.fullName.split(" ")[0]}.
                </span>
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-[1.8] text-champagne/80">
                Your beauty ecosystem prioritizes the {SAMPLE_PRODUCTS.length}{" "}
                products already on your shelf. Two items need an expiry review,
                and your Reception Dinner look is scheduled next.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/beauty-assistant"
                  className={buttonClasses({ variant: "ivory", size: "md" })}
                >
                  <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Open AI Assistant
                </Link>
                <Link
                  href="/emergency-assistant"
                  className={buttonClasses({ variant: "outlineLight", size: "md" })}
                >
                  Emergency 5-Min Look
                </Link>
              </div>
            </div>

            <div className="relative hidden h-full min-h-[260px] lg:col-span-4 lg:block">
              <Image
                src="/images/skincare-ritual.jpg"
                alt="Editorial skincare vessels"
                fill
                sizes="30vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-espresso via-espresso/20 to-transparent" />
            </div>
          </div>
        </section>

        <SampleDataBanner />

        {/* 5 Beauty Overview KPI Cards */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <StatCard
            label="Skin Profile"
            value={formatLabel(SAMPLE_PROFILE.skinType)}
            helper={`${SAMPLE_PROFILE.undertone ?? "Warm"} undertone`}
            href="/skin-intelligence"
            accent="burgundy"
            icon={<ScanFace className="h-4 w-4" strokeWidth={1.5} />}
          />
          <StatCard
            label="Makeup Products"
            value={SAMPLE_PRODUCTS.length}
            helper="Shelf-first tracking"
            href="/inventory"
            icon={<Package className="h-4 w-4" strokeWidth={1.5} />}
          />
          <StatCard
            label="Expiring / Expired"
            value={expiringOrExpired}
            helper="Needs safety check"
            href="/product-safety"
            accent="warning"
            icon={<AlertTriangle className="h-4 w-4" strokeWidth={1.5} />}
          />
          <StatCard
            label="Saved Looks"
            value={savedLooks}
            helper="In Makeup Memory"
            href="/makeup-memory"
            icon={<Archive className="h-4 w-4" strokeWidth={1.5} />}
          />
          <StatCard
            label="Monthly Budget"
            value={formatCurrency(SAMPLE_PROFILE.monthlyBudget ?? 4500)}
            helper={`${formatCurrency(decemberSpend)} spent in Dec`}
            href="/budget-optimizer"
            accent="sage"
            icon={<Wallet className="h-4 w-4" strokeWidth={1.5} />}
          />
        </section>

        {/* Dashboard Analytics Charts */}
        <DashboardCharts
          products={SAMPLE_PRODUCTS}
          spending={SAMPLE_MONTHLY_SPENDING}
        />

        {/* AI Beauty Insights + Upcoming Plans */}
        <section className="grid gap-8 lg:grid-cols-12">
          <div className="bg-burgundy p-7 text-ivory lg:col-span-6 lg:p-9">
            <p className="label-caps flex items-center gap-2 text-rose-light">
              <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
              AI Beauty Insights · Sample Preview
            </p>
            <h2 className="mt-3 font-display text-3xl font-light text-ivory">
              Prioritizing your current shelf first.
            </h2>
            <ul className="mt-6 space-y-4 border-t border-ivory/15 pt-5 text-sm leading-relaxed text-champagne/85">
              <li className="border-b border-ivory/10 pb-3.5">
                <span className="font-medium text-ivory">Layering tip:</span>{" "}
                Your water-based <strong>Luminous Skin Tint</strong> sits smoothest
                over <strong>Weightless Cloud Gel Cream</strong> rather than heavy
                silicone primer for daily wear.
              </li>
              <li className="border-b border-ivory/10 pb-3.5">
                <span className="font-medium text-ivory">Safety reminder:</span>{" "}
                <strong>Satin Rose Lip Oil</strong> passed its Nov 2026 expiry —
                consider replacing or sanitizing before your Dec 30 dinner.
              </li>
              <li>
                <span className="font-medium text-ivory">Climate match:</span>{" "}
                For humid evenings, press <strong>Translucent Blur Powder</strong>{" "}
                strictly along the T-zone to preserve luminous cheeks.
              </li>
            </ul>
            <Link
              href="/recommendations"
              className="mt-7 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-ivory hover:text-rose-light"
            >
              View Personal Intelligence
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="border border-champagne bg-alabaster p-7 lg:col-span-6 lg:p-9">
            <div className="mb-5 flex items-end justify-between border-b border-champagne pb-3">
              <div>
                <p className="label-caps text-burgundy">Schedule</p>
                <h2 className="mt-1 font-display text-3xl font-medium text-espresso">
                  Upcoming Beauty Plans
                </h2>
              </div>
              <Link
                href="/planner"
                className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-burgundy hover:text-espresso"
              >
                <CalendarDays className="h-3.5 w-3.5" strokeWidth={1.5} />
                Planner
              </Link>
            </div>
            <div className="divide-y divide-champagne">
              {SAMPLE_EVENTS.map((evt) => (
                <div key={evt.id} className="flex items-start justify-between gap-4 py-4">
                  <div className="flex items-start gap-3">
                    <span
                      className="mt-1.5 h-3.5 w-3.5 shrink-0 border border-sand"
                      style={{ backgroundColor: evt.outfitColor }}
                      title={`Outfit color ${evt.outfitColor}`}
                    />
                    <div>
                      <p className="font-display text-xl font-medium text-espresso">
                        {evt.title}
                      </p>
                      <p className="text-xs text-umber">{evt.suggestedLook}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <Badge variant="rose">{formatLabel(evt.occasion)}</Badge>
                    <p className="mt-1 text-[11px] text-umber">
                      {formatDisplayDate(evt.date)} · {evt.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* My Makeup Collection Table + Recommended For You */}
        <section className="grid gap-8 lg:grid-cols-12">
          <div className="border border-champagne bg-alabaster p-6 sm:p-7 lg:col-span-8">
            <div className="mb-5 flex items-end justify-between border-b border-champagne pb-3">
              <div>
                <p className="label-caps text-burgundy">Owned Shelf</p>
                <h2 className="mt-1 font-display text-3xl font-medium text-espresso">
                  My Makeup Collection
                </h2>
              </div>
              <Link
                href="/inventory"
                className="text-[11px] font-medium uppercase tracking-[0.18em] text-burgundy hover:text-espresso"
              >
                Manage All →
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] text-left text-xs">
                <thead>
                  <tr className="border-b border-champagne text-[10px] uppercase tracking-[0.18em] text-umber">
                    <th className="pb-3 font-medium">Product</th>
                    <th className="pb-3 font-medium">Category</th>
                    <th className="pb-3 font-medium">Shade</th>
                    <th className="pb-3 font-medium">Expiry Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-champagne/70">
                  {recentProducts.map((p) => {
                    const status = getExpiryStatus(p.expiryDate);
                    return (
                      <tr key={p.id} className="hover:bg-champagne-soft/40">
                        <td className="py-3.5 pr-4">
                          <div className="flex items-center gap-3">
                            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center bg-champagne-soft font-display text-base text-burgundy">
                              {p.brand.slice(0, 1)}
                            </span>
                            <div>
                              <p className="font-medium text-espresso">{p.name}</p>
                              <p className="text-[11px] text-umber">{p.brand}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 text-charcoal">
                          {formatLabel(p.category)}
                        </td>
                        <td className="py-3.5 text-umber">
                          {p.shade ?? "—"}
                        </td>
                        <td className="py-3.5">
                          <Badge
                            variant={
                              status === "expired"
                                ? "berry"
                                : status === "expiring_soon"
                                  ? "amber"
                                  : "sage"
                            }
                          >
                            {status === "expired"
                              ? "Expired"
                              : status === "expiring_soon"
                                ? "Expiring Soon"
                                : "Safe"}
                          </Badge>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="border border-champagne bg-champagne-soft/55 p-6 sm:p-7 lg:col-span-4">
            <p className="label-caps text-burgundy">Tailored For You</p>
            <h2 className="mt-1 font-display text-3xl font-medium text-espresso">
              Recommended Looks
            </h2>
            <div className="mt-5 space-y-4">
              {SAMPLE_RECOMMENDATIONS.slice(0, 3).map((rec) => (
                <Link
                  key={rec.id}
                  href="/makeup-memory"
                  className="block border-l-2 border-burgundy/60 bg-alabaster px-4 py-3.5 hover:border-burgundy transition-colors"
                >
                  <p className="text-[10px] uppercase tracking-[0.16em] text-rose">
                    {formatLabel(rec.category)}
                  </p>
                  <p className="mt-1 font-display text-xl font-medium text-espresso">
                    {rec.title}
                  </p>
                  <p className="mt-1 text-xs text-umber">{rec.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </PageMotion>
    </AppShell>
  );
}
