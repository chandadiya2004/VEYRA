"use client";

import { AlertTriangle, CheckCircle2, ShieldAlert } from "lucide-react";
import { AppShell } from "@/components/layout";
import { Badge, SampleDataBanner } from "@/components/shared";
import { PageMotion, StatCard } from "@/components/ui";
import { SAMPLE_PRODUCTS } from "@/data/mock-data";
import { formatDisplayDate, formatLabel, getExpiryStatus } from "@/lib/utils";

export default function ProductSafetyPage() {
  const categorized = SAMPLE_PRODUCTS.map((p) => ({
    ...p,
    status: getExpiryStatus(p.expiryDate),
  }));

  const expired = categorized.filter((p) => p.status === "expired");
  const expiringSoon = categorized.filter((p) => p.status === "expiring_soon");
  const safe = categorized.filter((p) => p.status === "safe");

  return (
    <AppShell
      eyebrow="Module 11 · Hygiene & Expiry Tracking"
      title="Product Safety & Expiry"
    >
      <PageMotion className="space-y-8 pb-10">
        <SampleDataBanner message="Safety reference guide: Expiry calculations use sample dates relative to Dec 27, 2026. Discard products that smell off or separate regardless of printed date." />

        <section className="grid gap-4 sm:grid-cols-3">
          <StatCard
            label="Expired Products"
            value={expired.length}
            helper="Stop using & replace"
            accent="burgundy"
            icon={<ShieldAlert className="h-4 w-4 text-crimson" />}
          />
          <StatCard
            label="Expiring Within 90 Days"
            value={expiringSoon.length}
            helper="Prioritize usage"
            accent="warning"
            icon={<AlertTriangle className="h-4 w-4 text-amber" />}
          />
          <StatCard
            label="Safe & Fresh"
            value={safe.length}
            helper="Within recommended window"
            accent="sage"
            icon={<CheckCircle2 className="h-4 w-4 text-sage" />}
          />
        </section>

        {/* Detailed Tracker */}
        <section className="border border-champagne bg-alabaster">
          <div className="border-b border-champagne px-6 py-4">
            <h2 className="font-display text-3xl font-medium text-espresso">
              Shelf Safety Ledger
            </h2>
          </div>

          <div className="divide-y divide-champagne">
            {[...expired, ...expiringSoon, ...safe].map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-2xl font-medium text-espresso">
                      {item.name}
                    </h3>
                    <Badge variant="beige">{formatLabel(item.category)}</Badge>
                  </div>
                  <p className="text-xs text-umber">
                    {item.brand} · Purchased{" "}
                    {item.purchaseDate ? formatDisplayDate(item.purchaseDate) : "—"} ·
                    Expires {item.expiryDate ? formatDisplayDate(item.expiryDate) : "—"}
                  </p>
                </div>

                <Badge
                  size="md"
                  variant={
                    item.status === "expired"
                      ? "berry"
                      : item.status === "expiring_soon"
                        ? "amber"
                        : "sage"
                  }
                >
                  {item.status === "expired"
                    ? "Expired — Do Not Use"
                    : item.status === "expiring_soon"
                      ? "Expiring Soon"
                      : "Safe to Use"}
                </Badge>
              </div>
            ))}
          </div>
        </section>

        {/* Safety Guidelines */}
        <section className="grid gap-5 md:grid-cols-3">
          {[
            { title: "Eye & Lip Products", rule: "Replace mascara every 3–6 months and lip oils/glosses every 12 months once opened." },
            { title: "Sanitizing Powders", rule: "Mist compact powders lightly with 70% isopropyl alcohol every few weeks and let air-dry." },
            { title: "Storage Climate", rule: "Keep vitamin C, SPF, and serums away from humid bathroom steam and direct window sunlight." },
          ].map((tip) => (
            <div key={tip.title} className="border-l-2 border-burgundy bg-champagne-soft/60 p-5">
              <p className="font-display text-xl font-medium text-espresso">{tip.title}</p>
              <p className="mt-2 text-xs leading-relaxed text-charcoal">{tip.rule}</p>
            </div>
          ))}
        </section>
      </PageMotion>
    </AppShell>
  );
}
