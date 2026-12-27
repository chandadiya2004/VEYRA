"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout";
import { Badge, SampleDataBanner } from "@/components/shared";
import { PageMotion } from "@/components/ui";
import { SAMPLE_SHADE_MATCHES } from "@/data/mock-data";
import { formatCurrency, formatLabel } from "@/lib/utils";

const UNDERTONES = ["all", "warm", "neutral", "olive", "cool"] as const;
const DEPTHS = ["all", "fair", "light", "medium", "tan", "deep"] as const;

export default function ShadeIntelligencePage() {
  const [undertone, setUndertone] = useState<(typeof UNDERTONES)[number]>("warm");
  const [depth, setDepth] = useState<(typeof DEPTHS)[number]>("medium");

  const matches = SAMPLE_SHADE_MATCHES.filter((s) => {
    const matchU = undertone === "all" || s.undertone === undertone;
    const matchD = depth === "all" || s.depth === depth;
    return matchU && matchD;
  });

  const displayMatches = matches.length > 0 ? matches : SAMPLE_SHADE_MATCHES.slice(0, 4);

  return (
    <AppShell
      eyebrow="Module 10 · Shade Finder"
      title="Shade Intelligence Engine"
    >
      <PageMotion className="space-y-8 pb-10">
        <SampleDataBanner message="Preview shade finder: Swatches represent approximate cosmetic references. Always confirm undertone in natural daylight." />

        <div className="grid gap-6 border border-champagne bg-alabaster p-6 md:grid-cols-2">
          <div>
            <p className="label-caps mb-3 text-burgundy">Undertone Selection</p>
            <div className="flex flex-wrap gap-2">
              {UNDERTONES.map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => setUndertone(u)}
                  className="cursor-pointer"
                >
                  <Badge size="md" variant={undertone === u ? "burgundy" : "outline"}>
                    {formatLabel(u)}
                  </Badge>
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="label-caps mb-3 text-burgundy">Skin Tone Depth</p>
            <div className="flex flex-wrap gap-2">
              {DEPTHS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDepth(d)}
                  className="cursor-pointer"
                >
                  <Badge size="md" variant={depth === d ? "espresso" : "outline"}>
                    {formatLabel(d)}
                  </Badge>
                </button>
              ))}
            </div>
          </div>
        </div>

        {matches.length === 0 && (
          <p className="text-xs italic text-umber">
            No exact filter combo in sample set — showing closest reference matches.
          </p>
        )}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {displayMatches.map((shade) => (
            <article key={shade.id} className="border border-champagne bg-alabaster">
              <div
                className="flex h-28 items-end justify-between p-4"
                style={{ backgroundColor: shade.hex }}
              >
                <span className="bg-ivory/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-espresso">
                  {shade.shadeCode}
                </span>
                <span className="bg-espresso/85 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-ivory">
                  {shade.matchScore}% Match (Est.)
                </span>
              </div>
              <div className="p-5">
                <p className="text-[10px] uppercase tracking-[0.18em] text-burgundy">
                  {shade.brand}
                </p>
                <h2 className="mt-1 font-display text-2xl font-medium text-espresso">
                  {shade.shadeName}
                </h2>
                <p className="text-xs text-umber">{shade.productName}</p>
                <div className="mt-4 flex items-center justify-between border-t border-champagne pt-3 text-xs">
                  <span className="text-charcoal">
                    {formatLabel(shade.undertone)} · {shade.finish}
                  </span>
                  <span className="font-medium text-espresso">
                    {formatCurrency(shade.price)}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </PageMotion>
    </AppShell>
  );
}
