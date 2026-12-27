"use client";

import { useState } from "react";
import { CloudRain, CloudSun, Droplets, Snowflake, Sun, Thermometer } from "lucide-react";
import { AppShell } from "@/components/layout";
import { Badge, SampleDataBanner } from "@/components/shared";
import { PageMotion } from "@/components/ui";

const CLIMATES = [
  {
    id: "humid",
    label: "Humid",
    icon: Droplets,
    temp: "30°C",
    humidity: "82%",
    finish: "Breathable Satin-Matte",
    tips: [
      "Skip heavy occlusive primers; apply gel moisturizer 10 minutes before SPF.",
      "Press translucent setting powder solely on forehead, nose wings, and chin.",
      "Choose cream-to-powder blush over dewy balm formulas for longer wear.",
    ],
    avoid: "Thick silicone-heavy layers and heavy facial oils under foundation.",
  },
  {
    id: "hot",
    label: "Hot & Sunny",
    icon: Sun,
    temp: "36°C",
    humidity: "45%",
    finish: "Featherlight UV Shield",
    tips: [
      "Lead with broad-spectrum SPF 50 and lightweight sheer skin tint.",
      "Swap dark smoky eyeshadow for cream champagne wash that won't crease.",
      "Carry blotting sheets and a tinted lip SPF balm for quick touch-ups.",
    ],
    avoid: "Full-coverage matte masks that break unevenly in direct heat.",
  },
  {
    id: "cold",
    label: "Cold & Dry",
    icon: Snowflake,
    temp: "14°C",
    humidity: "28%",
    finish: "Luminous Hydrating Dew",
    tips: [
      "Layer ceramide cleanser + hyaluronic serum before satin foundation.",
      "Embrace cream blush, lip oil, and hydrating concealer over heavy powder.",
      "Apply leave-in conditioner to ends to calm static frizz.",
    ],
    avoid: "Denatured alcohol setting sprays and baking under the eyes.",
  },
  {
    id: "rainy",
    label: "Rainy / Monsoon",
    icon: CloudRain,
    temp: "26°C",
    humidity: "92%",
    finish: "Transfer-Resistant Minimal",
    tips: [
      "Keep base sheer so sudden drizzle never causes visible streaking.",
      "Opt for tubing mascara and softly stained lips over thick gloss.",
      "Style hair in a sleek low chignon with anti-frizz leave-in.",
    ],
    avoid: "Unset cream bronzers and water-soluble eye pencils.",
  },
] as const;

export default function ClimateIntelligencePage() {
  const [selectedId, setSelectedId] = useState<(typeof CLIMATES)[number]["id"]>("humid");
  const active = CLIMATES.find((c) => c.id === selectedId) ?? CLIMATES[0];
  const ActiveIcon = active.icon;

  return (
    <AppShell
      eyebrow="Module 13 · Environment Aware"
      title="Climate-Adaptive Beauty"
    >
      <PageMotion className="space-y-8 pb-10">
        <SampleDataBanner message="Weather preview: Select a climate profile below. Live geolocation weather integration connects later via Python FastAPI." />

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {CLIMATES.map((c) => {
            const Icon = c.icon;
            const isSelected = c.id === selectedId;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedId(c.id)}
                className={`flex flex-col items-start gap-2 border p-5 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? "border-burgundy bg-espresso text-ivory"
                    : "border-champagne bg-alabaster text-espresso hover:border-rose"
                }`}
              >
                <Icon className={`h-5 w-5 ${isSelected ? "text-rose-light" : "text-burgundy"}`} strokeWidth={1.5} />
                <span className="font-display text-2xl font-medium">{c.label}</span>
                <span className={`text-xs ${isSelected ? "text-champagne/75" : "text-umber"}`}>
                  {c.temp} · {c.humidity} RH
                </span>
              </button>
            );
          })}
        </div>

        <section className="grid gap-8 border border-champagne bg-alabaster p-7 lg:grid-cols-12 lg:p-10">
          <div className="lg:col-span-5">
            <Badge variant="rose" size="md">
              <CloudSun className="h-3.5 w-3.5" />
              Active Climate Profile
            </Badge>
            <h2 className="mt-4 flex items-center gap-3 font-display text-4xl font-medium text-espresso">
              <ActiveIcon className="h-8 w-8 text-burgundy" strokeWidth={1.3} />
              {active.label}
            </h2>
            <div className="mt-6 flex gap-8 border-y border-champagne py-5">
              <div>
                <p className="label-caps flex items-center gap-1.5 text-umber">
                  <Thermometer className="h-3.5 w-3.5" /> Temp
                </p>
                <p className="mt-1 font-display text-3xl text-espresso">{active.temp}</p>
              </div>
              <div>
                <p className="label-caps flex items-center gap-1.5 text-umber">
                  <Droplets className="h-3.5 w-3.5" /> Humidity
                </p>
                <p className="mt-1 font-display text-3xl text-espresso">{active.humidity}</p>
              </div>
            </div>
            <p className="mt-5 text-xs uppercase tracking-[0.16em] text-burgundy">
              Recommended Finish: {active.finish}
            </p>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <div>
              <p className="label-caps text-burgundy">Recommended Adjustments</p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-charcoal">
                {active.tips.map((tip, i) => (
                  <li key={tip} className="flex gap-3 border-b border-champagne/70 pb-3">
                    <span className="font-display text-lg text-rose">0{i + 1}</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-l-2 border-amber bg-amber-soft/70 px-5 py-4 text-xs leading-relaxed text-espresso">
              <strong>What to skip in {active.label.toLowerCase()} conditions:</strong>{" "}
              {active.avoid}
            </div>
          </div>
        </section>
      </PageMotion>
    </AppShell>
  );
}
