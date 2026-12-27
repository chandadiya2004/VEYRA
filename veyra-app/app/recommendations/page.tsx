"use client";

import Link from "next/link";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ArrowRight, Sparkles } from "lucide-react";
import { AppShell } from "@/components/layout";
import { Badge, SampleDataBanner, buttonClasses } from "@/components/shared";
import { PageMotion } from "@/components/ui";
import {
  SAMPLE_PRODUCTS,
  SAMPLE_PROFILE,
  SAMPLE_RECOMMENDATIONS,
} from "@/data/mock-data";
import { formatLabel } from "@/lib/utils";

export default function RecommendationsPage() {
  const frequentProducts = [...SAMPLE_PRODUCTS]
    .sort((a, b) => (b.usageCount ?? 0) - (a.usageCount ?? 0))
    .slice(0, 5);

  const usageChartData = frequentProducts.map((p) => ({
    name: p.brand,
    uses: p.usageCount ?? 0,
  }));

  return (
    <AppShell
      eyebrow="Module 05 · Personal Beauty Intelligence"
      title="Product Recommendations"
      actions={
        <Link
          href="/inventory"
          className={buttonClasses({ variant: "outline", size: "sm" })}
        >
          View Owned Shelf
        </Link>
      }
    >
      <PageMotion className="space-y-9 pb-10">
        <SampleDataBanner message="Inventory-first intelligence: Suggestions below prioritize products you already own before recommending new additions." />

        {/* Preference Summary */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Skin & Tone", value: `${formatLabel(SAMPLE_PROFILE.skinType)} · ${formatLabel(SAMPLE_PROFILE.undertone ?? "warm")}` },
            { label: "Hair Texture", value: formatLabel(SAMPLE_PROFILE.hairType) },
            { label: "Avoid List", value: SAMPLE_PROFILE.allergies.join(", ") || "None" },
            { label: "Aesthetic Focus", value: SAMPLE_PROFILE.stylingPreferences[0] ?? "Minimalist" },
          ].map((stat) => (
            <div key={stat.label} className="border border-champagne bg-alabaster p-5">
              <p className="label-caps text-umber">{stat.label}</p>
              <p className="mt-2 font-display text-2xl font-medium text-espresso">
                {stat.value}
              </p>
            </div>
          ))}
        </section>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Frequently Used Chart */}
          <section className="border border-champagne bg-alabaster p-6 lg:col-span-7">
            <p className="label-caps text-burgundy">Habit Summary</p>
            <h2 className="mt-1 font-display text-3xl font-medium text-espresso">
              Most-Reached-For Products
            </h2>
            <p className="mt-1 text-xs text-umber">
              Sample usage counts from your recent routines.
            </p>
            <div className="mt-6 h-[260px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={usageChartData} margin={{ top: 8, right: 12, left: -24, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E8DCD0" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#6A5D5E" }} axisLine={{ stroke: "#E8DCD0" }} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#6A5D5E" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: "#211719", border: "none", color: "#F8F4EF", fontSize: "12px" }} />
                  <Bar dataKey="uses" fill="#632E3B" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* Personalized Habit Notes */}
          <section className="bg-espresso p-7 text-ivory lg:col-span-5">
            <p className="label-caps flex items-center gap-2 text-rose-light">
              <Sparkles className="h-3.5 w-3.5" />
              Tailored Insights
            </p>
            <h2 className="mt-2 font-display text-3xl font-light text-ivory">
              Your Beauty Rhythm
            </h2>
            <ul className="mt-6 space-y-4 border-t border-ivory/15 pt-5 text-sm leading-relaxed text-champagne/80">
              <li>You consistently reach for fragrance-free gel textures — keep avoiding denatured alcohol primers.</li>
              <li>Your <strong className="text-ivory">Dusty Rose</strong> blush doubles effortlessly as an eyelid wash for faster morning routines.</li>
              <li>Only <strong className="text-ivory">16 uses</strong> logged on your silicone grip primer; consider saving it solely for humid outdoor events.</li>
            </ul>
            <Link
              href="/beauty-assistant"
              className="mt-8 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-rose-light hover:text-ivory"
            >
              Ask for New Look Ideas
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </section>
        </div>

        {/* Personalized Recommendations */}
        <section className="grid gap-6 md:grid-cols-2">
          {SAMPLE_RECOMMENDATIONS.map((rec) => (
            <article key={rec.id} className="border border-champagne bg-alabaster p-6">
              <div className="flex items-center justify-between">
                <Badge variant="rose">{formatLabel(rec.category)}</Badge>
                <span className="text-[10px] uppercase tracking-[0.16em] text-umber">
                  Sample Insight
                </span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-medium text-espresso">
                {rec.title}
              </h3>
              <p className="mt-2 text-sm text-umber">{rec.summary}</p>
              {rec.usedProducts && (
                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-champagne pt-3">
                  {rec.usedProducts.map((p) => (
                    <Badge key={p} variant="sage">
                      Owned: {p}
                    </Badge>
                  ))}
                </div>
              )}
            </article>
          ))}
        </section>
      </PageMotion>
    </AppShell>
  );
}
