"use client";

import { useState } from "react";
import { Check, Luggage } from "lucide-react";
import { AppShell } from "@/components/layout";
import { Badge, Input, SampleDataBanner, Select } from "@/components/shared";
import { PageMotion } from "@/components/ui";
import { SAMPLE_PRODUCTS } from "@/data/mock-data";

const EXTRA_ESSENTIALS = [
  { id: "ess-1", name: "Blotting Sheets (Pocket Pack)", category: "Touch-Up", reason: "Zero-bulk shine control on flights." },
  { id: "ess-2", name: "Travel Mini Micellar Pads", category: "Prep", reason: "Easy makeup removal in transit." },
];

export default function TravelKitPage() {
  const [destination, setDestination] = useState("Goa, India");
  const [duration, setDuration] = useState("4");
  const [weather, setWeather] = useState("humid");
  const [selectedOwnedIds, setSelectedOwnedIds] = useState<string[]>([
    "prod-01",
    "prod-03",
    "prod-04",
    "prod-06",
    "prod-07",
  ]);
  const [packedIds, setPackedIds] = useState<string[]>(["prod-01", "prod-04"]);

  const toggleOwned = (id: string) => {
    setSelectedOwnedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const togglePacked = (id: string) => {
    setPackedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const kitItems = [
    ...SAMPLE_PRODUCTS.filter((p) => selectedOwnedIds.includes(p.id)).map((p) => ({
      id: p.id,
      name: p.name,
      sub: p.brand,
      source: "owned" as const,
    })),
    ...EXTRA_ESSENTIALS.map((e) => ({
      id: e.id,
      name: e.name,
      sub: e.reason,
      source: "essential" as const,
    })),
  ];

  const packedCount = kitItems.filter((k) => packedIds.includes(k.id)).length;

  return (
    <AppShell eyebrow="Module 16 · Pack Smart" title="AI Travel Beauty Kit">
      <PageMotion className="space-y-8 pb-10">
        <SampleDataBanner message="Curate your compact travel pouch directly from your existing inventory with an interactive packing checklist." />

        <div className="grid gap-5 border border-champagne bg-alabaster p-6 md:grid-cols-3">
          <Input
            label="Destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
          />
          <Select
            label="Trip Duration"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            options={[
              { value: "2", label: "Weekend (2 days)" },
              { value: "4", label: "Short Trip (4 days)" },
              { value: "7", label: "1 Week (7 days)" },
              { value: "14", label: "2 Weeks (14 days)" },
            ]}
          />
          <Select
            label="Expected Weather"
            value={weather}
            onChange={(e) => setWeather(e.target.value)}
            options={[
              { value: "humid", label: "Coastal / Humid" },
              { value: "hot", label: "Hot & Sunny" },
              { value: "cold", label: "Cold & Dry" },
              { value: "rainy", label: "Rainy" },
            ]}
          />
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Select From Existing Inventory */}
          <section className="space-y-4 lg:col-span-6">
            <p className="label-caps text-burgundy">
              Select From Your Inventory
            </p>
            <div className="space-y-2">
              {SAMPLE_PRODUCTS.map((p) => {
                const chosen = selectedOwnedIds.includes(p.id);
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => toggleOwned(p.id)}
                    className={`flex w-full items-center justify-between border px-4 py-3 text-left text-xs transition-colors cursor-pointer ${
                      chosen
                        ? "border-burgundy bg-rose-veil/50"
                        : "border-champagne bg-alabaster hover:border-rose"
                    }`}
                  >
                    <span>
                      <strong className="text-espresso">{p.name}</strong>{" "}
                      <span className="text-umber">· {p.brand}</span>
                    </span>
                    <Badge variant={chosen ? "burgundy" : "outline"}>
                      {chosen ? "In Kit" : "Add"}
                    </Badge>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Packing Checklist */}
          <section className="border border-champagne bg-espresso p-7 text-ivory lg:col-span-6">
            <div className="flex items-start justify-between border-b border-ivory/15 pb-4">
              <div>
                <p className="label-caps flex items-center gap-2 text-rose-light">
                  <Luggage className="h-3.5 w-3.5" />
                  {destination} · {duration} Days
                </p>
                <h2 className="mt-1 font-display text-3xl font-light text-ivory">
                  Packing Checklist
                </h2>
              </div>
              <span className="font-display text-2xl text-rose-light">
                {packedCount}/{kitItems.length}
              </span>
            </div>

            <div className="mt-5 space-y-2.5">
              {kitItems.map((item) => {
                const done = packedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => togglePacked(item.id)}
                    className={`flex w-full items-center gap-3 border px-4 py-3 text-left text-xs transition-colors cursor-pointer ${
                      done
                        ? "border-rose-light/40 bg-burgundy/60 text-champagne"
                        : "border-ivory/12 bg-ivory/5 text-ivory hover:border-rose-light/50"
                    }`}
                  >
                    <span
                      className={`inline-flex h-5 w-5 shrink-0 items-center justify-center border ${
                        done
                          ? "border-rose-light bg-rose-light text-espresso"
                          : "border-champagne/40"
                      }`}
                    >
                      {done && <Check className="h-3 w-3" strokeWidth={2.5} />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className={`truncate font-medium ${done ? "line-through opacity-75" : ""}`}>
                        {item.name}
                      </p>
                      <p className="truncate text-[11px] text-champagne/60">{item.sub}</p>
                    </div>
                    <span className="text-[9px] uppercase tracking-[0.14em] text-rose-light">
                      {item.source === "owned" ? "Owned" : "Extra"}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </PageMotion>
    </AppShell>
  );
}
