"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { MarketingHeader, MarketingFooter } from "@/components/layout";
import { Badge, Button, SampleDataBanner } from "@/components/shared";
import { useToast } from "@/components/ui/ToastProvider";

const TIERS = [
  {
    id: "free",
    name: "VEYRA Free",
    monthly: 0,
    annual: 0,
    desc: "Essential personal beauty organization to start your kit.",
    features: [
      "Basic profile & beauty preferences",
      "Basic inventory & expiry tracking",
      "Limited AI beauty features",
      "Basic artist discovery",
      "Basic beauty calendar & tutorials",
    ],
  },
  {
    id: "plus",
    name: "VEYRA Plus",
    monthly: 199,
    annual: 1999,
    recommended: true,
    desc: "Intelligent personalization for everyday routines & planning.",
    features: [
      "Expanded AI makeup tutorials",
      "Extended inventory & Look Within Your Kit",
      "Personalized skincare routine organization",
      "AI Makeup Memory & Shade Intelligence",
      "Occasion Planner & Emergency Assistant",
      "Budget Optimizer & Compatibility Checker",
      "Multilingual Voice Assistant (usage limits)",
    ],
  },
  {
    id: "elite",
    name: "VEYRA Elite",
    monthly: 499,
    annual: 4999,
    desc: "Full ecosystem mastery, technique evaluation & pro bridge.",
    features: [
      "Everything in VEYRA Plus",
      "Advanced AI Makeup Artist & coaching",
      "AI Makeup Technique Evaluator",
      "Personal Beauty Intelligence Graph",
      "Advanced climate & travel planning",
      "Higher voice & AI usage limits",
      "Priority support & Artist–AI Bridge tools",
    ],
  },
];

export default function PricingPage() {
  const [annual, setAnnual] = useState(false);
  const { notify } = useToast();

  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      <MarketingHeader tone="light" />

      <main className="mx-auto max-w-[1320px] px-6 pt-32 pb-24 sm:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="label-caps text-mauve">Subscription &amp; Pricing</p>
          <h1 className="mt-3 font-display text-5xl font-light text-plum sm:text-6xl">
            Choose your <span className="italic font-normal text-rose-hover">beauty tier.</span>
          </h1>
          <p className="mt-4 text-sm text-umber">
            Proposed INR pricing from the VEYRA product specification — not confirmed live payment offers.
          </p>

          <div className="mt-8 inline-flex items-center rounded-full border border-sand bg-alabaster p-1">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`rounded-full px-5 py-2 text-xs font-medium uppercase tracking-[0.14em] cursor-pointer transition-colors ${!annual ? "bg-plum text-ivory" : "text-umber"}`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`rounded-full px-5 py-2 text-xs font-medium uppercase tracking-[0.14em] cursor-pointer transition-colors ${annual ? "bg-plum text-ivory" : "text-umber"}`}
            >
              Annual (Save ~16%)
            </button>
          </div>
        </div>

        <SampleDataBanner className="mx-auto mt-8 max-w-3xl" message="Preview billing: No live payment gateway is connected. Selecting a plan records your preview choice only." />

        <div className="mt-12 grid gap-7 lg:grid-cols-3">
          {TIERS.map((tier) => {
            const price = annual ? tier.annual : tier.monthly;
            const periodLabel = tier.monthly === 0 ? "forever" : annual ? "/ year" : "/ month";
            return (
              <div
                key={tier.id}
                className={`flex flex-col justify-between rounded-2xl border p-8 ${
                  tier.recommended
                    ? "border-plum bg-plum text-ivory shadow-xl"
                    : "border-champagne bg-alabaster text-charcoal"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h2 className={`font-display text-3xl font-medium ${tier.recommended ? "text-ivory" : "text-plum"}`}>
                      {tier.name}
                    </h2>
                    {tier.recommended && <Badge variant="rose">Recommended</Badge>}
                  </div>
                  <p className={`mt-2 text-xs ${tier.recommended ? "text-champagne/80" : "text-umber"}`}>
                    {tier.desc}
                  </p>
                  <p className="mt-6">
                    <span className="font-display text-5xl font-light">₹{price.toLocaleString("en-IN")}</span>
                    <span className={`ml-2 text-xs ${tier.recommended ? "text-champagne/70" : "text-umber"}`}>
                      {periodLabel}
                    </span>
                  </p>
                  <ul className="mt-7 space-y-3 border-t border-current/15 pt-6 text-sm">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <Check className={`mt-0.5 h-4 w-4 shrink-0 ${tier.recommended ? "text-rose-light" : "text-plum"}`} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Button
                  variant={tier.recommended ? "ivory" : "primary"}
                  size="lg"
                  fullWidth
                  className="mt-8"
                  onClick={() =>
                    notify(`${tier.name} (${annual ? "Annual" : "Monthly"}) noted in preview mode — no charge made.`, "info")
                  }
                >
                  Choose {tier.name}
                </Button>
              </div>
            );
          })}
        </div>

        <p className="mt-10 text-center text-xs text-umber">
          Already inside the studio?{" "}
          <Link href="/subscription" className="text-plum underline">Manage Subscription</Link>
        </p>
      </main>

      <MarketingFooter />
    </div>
  );
}
