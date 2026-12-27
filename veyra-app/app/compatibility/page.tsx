"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, FlaskConical } from "lucide-react";
import { AppShell } from "@/components/layout";
import { Badge, SampleDataBanner } from "@/components/shared";
import { PageMotion } from "@/components/ui";
import { SAMPLE_PRODUCTS } from "@/data/mock-data";
import { formatLabel } from "@/lib/utils";
import type { BeautyProduct, CompatibilityRuleResult } from "@/types";

function evaluateCompatibility(selected: BeautyProduct[]): CompatibilityRuleResult {
  const formulas = new Set(selected.map((p) => p.baseFormula ?? "other"));
  const hasWater = formulas.has("water");
  const hasSilicone = formulas.has("silicone");
  const hasOil = formulas.has("oil");

  if (hasWater && hasSilicone) {
    return {
      status: "caution",
      headline: "Water + Silicone Layering Caution",
      summary:
        "Pairing water-based formulas directly with heavy silicone layers can occasionally cause pilling or uneven separation.",
      warnings: [
        "Give the lower layer at least 3–5 minutes to absorb completely.",
        "Avoid vigorous rubbing when layering your skin tint over silicone SPF/primer.",
      ],
      tips: [
        "Press products in gently with a damp sponge instead of sweeping.",
        "For daily wear, try pairing your water-based gel cream directly with your water-based skin tint.",
      ],
      alternatives: ["Layer Weightless Cloud Gel Cream under Luminous Skin Tint for seamless wear."],
    };
  }

  if (hasOil && hasWater && selected.length >= 2) {
    return {
      status: "caution",
      headline: "Oil + Water Base Pairing",
      summary:
        "Oil-rich products should always sit above water-based serums or tints to avoid breaking down coverage.",
      warnings: ["Applying oil before a water tint may reduce longevity on combination T-zones."],
      tips: ["Tap cream/oil blushes gently as a final cheek veil rather than mixing together."],
      alternatives: ["Keep Botanical Leave-In strictly on hair ends away from skincare prep."],
    };
  }

  return {
    status: "compatible",
    headline: "Harmonious Pairing",
    summary:
      "These selected products share compatible base textures and should layer smoothly together.",
    warnings: [],
    tips: [
      "Apply thinnest textures first and allow 60 seconds between skincare layers.",
      "Always patch-test new ingredient combinations if you have fragrance sensitivities.",
    ],
    alternatives: [],
  };
}

export default function CompatibilityPage() {
  const [selectedIds, setSelectedIds] = useState<string[]>(["prod-05", "prod-06"]);

  const toggle = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const selectedProducts = SAMPLE_PRODUCTS.filter((p) => selectedIds.includes(p.id));
  const result = selectedProducts.length >= 2 ? evaluateCompatibility(selectedProducts) : null;

  return (
    <AppShell
      eyebrow="Module 14 · Ingredient & Texture Logic"
      title="Makeup Compatibility Checker"
    >
      <PageMotion className="space-y-8 pb-10">
        <SampleDataBanner message="Preview compatibility rules: Select two or more items from your shelf to inspect base-formula layering guidance (not dermatological advice)." />

        <div className="grid gap-8 lg:grid-cols-12">
          <section className="space-y-4 lg:col-span-7">
            <p className="label-caps text-burgundy">
              Select 2 or More Products ({selectedIds.length} chosen)
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {SAMPLE_PRODUCTS.map((p) => {
                const active = selectedIds.includes(p.id);
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => toggle(p.id)}
                    className={`flex flex-col items-start border p-4 text-left transition-colors cursor-pointer ${
                      active
                        ? "border-burgundy bg-rose-veil/60"
                        : "border-champagne bg-alabaster hover:border-rose"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span className="text-[10px] uppercase tracking-[0.16em] text-burgundy">
                        {p.brand}
                      </span>
                      <Badge variant={active ? "burgundy" : "beige"}>
                        {formatLabel(p.baseFormula ?? "other")}
                      </Badge>
                    </div>
                    <span className="mt-2 font-display text-xl font-medium text-espresso">
                      {p.name}
                    </span>
                    {p.keyIngredients && (
                      <span className="mt-1 text-[11px] text-umber">
                        {p.keyIngredients.slice(0, 2).join(", ")}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          <section className="lg:col-span-5">
            <div className="sticky top-24 border border-champagne bg-alabaster p-7">
              <p className="label-caps flex items-center gap-2 text-burgundy">
                <FlaskConical className="h-3.5 w-3.5" />
                Compatibility Readout
              </p>

              {!result ? (
                <p className="mt-6 text-sm text-umber">
                  Select at least <strong>two products</strong> from your shelf to
                  check layering compatibility and base-formula warnings.
                </p>
              ) : (
                <div className="mt-5 space-y-5">
                  <div
                    className={`flex items-start gap-3 border-l-2 p-4 ${
                      result.status === "compatible"
                        ? "border-sage bg-sage-soft text-sage"
                        : "border-amber bg-amber-soft text-amber"
                    }`}
                  >
                    {result.status === "compatible" ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                    ) : (
                      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
                    )}
                    <div>
                      <p className="font-display text-2xl font-medium text-espresso">
                        {result.headline}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-charcoal">
                        {result.summary}
                      </p>
                    </div>
                  </div>

                  {result.warnings.length > 0 && (
                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-amber">
                        Watchouts
                      </p>
                      <ul className="mt-2 space-y-1.5 text-xs text-charcoal">
                        {result.warnings.map((w) => (
                          <li key={w}>• {w}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-burgundy">
                      Application Tips
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs text-charcoal">
                      {result.tips.map((t) => (
                        <li key={t}>• {t}</li>
                      ))}
                    </ul>
                  </div>

                  {result.alternatives.length > 0 && (
                    <div className="border-t border-champagne pt-4 text-xs text-umber">
                      <strong>Suggested alternative:</strong> {result.alternatives[0]}
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>
        </div>
      </PageMotion>
    </AppShell>
  );
}
