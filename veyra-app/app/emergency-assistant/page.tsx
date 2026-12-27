"use client";

import { useState } from "react";
import { Clock, Zap } from "lucide-react";
import { AppShell } from "@/components/layout";
import { Badge, SampleDataBanner } from "@/components/shared";
import { PageMotion } from "@/components/ui";

const SITUATIONS = [
  {
    id: "rush",
    title: "5-Minute Morning Rush",
    time: "5 min",
    steps: [
      "Rinse face with cool water and press Weightless Cloud Gel Cream.",
      "Apply Mineral Velvet SPF 50 evenly.",
      "Tap Soft Velvet Blush — Dusty Rose on cheekbones and eyelids.",
      "Brush brows up and finish with tinted lip balm.",
    ],
    owned: ["Weightless Cloud Gel Cream", "Mineral Velvet SPF 50", "Soft Velvet Blush — Dusty Rose"],
  },
  {
    id: "smudge",
    title: "Mascara / Liner Smudge Rescue",
    time: "2 min",
    steps: [
      "Wait 60 seconds for the wet smudge to dry completely — never wipe wet pigment.",
      "Flick the dried fleck upward using a clean dry spoolie.",
      "Press a fingertip of Luminous Skin Tint over the tiny spot if needed.",
    ],
    owned: ["Luminous Skin Tint — 04 Sand"],
  },
  {
    id: "shine",
    title: "Oily T-Zone Before Photos",
    time: "2 min",
    steps: [
      "Blot excess shine gently with a clean tissue — press, don't drag.",
      "Tap a small amount of Translucent Blur Setting Powder down the center.",
      "Leave upper cheekbones untouched so your natural glow stays luminous.",
    ],
    owned: ["Translucent Blur Setting Powder"],
  },
  {
    id: "wedding",
    title: "Last-Minute Wedding Touch-Up",
    time: "4 min",
    steps: [
      "Blot T-zone and set with a light veil of Translucent Blur Powder.",
      "Re-press Dusty Rose cream blush softly high on the cheekbone.",
      "Refresh lips with warm rosy sheen and tuck stray waves behind one ear.",
    ],
    owned: ["Translucent Blur Setting Powder", "Soft Velvet Blush — Dusty Rose"],
  },
];

export default function EmergencyAssistantPage() {
  const [selectedId, setSelectedId] = useState(SITUATIONS[0].id);
  const current = SITUATIONS.find((s) => s.id === selectedId) ?? SITUATIONS[0];

  return (
    <AppShell
      eyebrow="Module 15 · Rapid Rescue"
      title="Emergency Makeup Assistant"
    >
      <PageMotion className="space-y-8 pb-10">
        <SampleDataBanner message="Quick-rescue guide built around products already in your inventory." />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SITUATIONS.map((sit) => {
            const active = sit.id === selectedId;
            return (
              <button
                key={sit.id}
                type="button"
                onClick={() => setSelectedId(sit.id)}
                className={`flex flex-col items-start gap-2 border p-5 text-left transition-colors cursor-pointer ${
                  active
                    ? "border-burgundy bg-burgundy text-ivory"
                    : "border-champagne bg-alabaster text-espresso hover:border-rose"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <Zap className={`h-4 w-4 ${active ? "text-rose-light" : "text-burgundy"}`} />
                  <span className={`text-[10px] uppercase tracking-[0.16em] ${active ? "text-champagne" : "text-umber"}`}>
                    {sit.time}
                  </span>
                </div>
                <span className="mt-1 font-display text-2xl font-medium leading-snug">
                  {sit.title}
                </span>
              </button>
            );
          })}
        </div>

        <section className="border border-champagne bg-alabaster p-7 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-champagne pb-5">
            <div>
              <p className="label-caps text-burgundy">Rapid Action Plan</p>
              <h2 className="mt-1 font-display text-4xl font-medium text-espresso">
                {current.title}
              </h2>
            </div>
            <Badge variant="espresso" size="md">
              <Clock className="h-3.5 w-3.5" /> {current.time}
            </Badge>
          </div>

          <ol className="mt-7 space-y-4">
            {current.steps.map((step, i) => (
              <li
                key={step}
                className="flex items-baseline gap-4 border-b border-champagne/70 pb-4 text-sm text-charcoal last:border-b-0"
              >
                <span className="font-display text-2xl text-rose">0{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          <div className="mt-7 flex flex-wrap items-center gap-2 border-t border-champagne pt-5">
            <span className="mr-2 text-[10px] uppercase tracking-[0.16em] text-umber">
              Using Owned Items:
            </span>
            {current.owned.map((item) => (
              <Badge key={item} variant="sage">
                {item}
              </Badge>
            ))}
          </div>
        </section>
      </PageMotion>
    </AppShell>
  );
}
