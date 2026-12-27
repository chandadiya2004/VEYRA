"use client";

import { useState } from "react";
import { ShieldAlert, Sparkles } from "lucide-react";
import { AppShell } from "@/components/layout";
import {
  Badge,
  Button,
  SampleDataBanner,
  Select,
} from "@/components/shared";
import { ConsentUploadBox, PageMotion } from "@/components/ui";
import { SAMPLE_PROFILE, SAMPLE_SKIN_METRICS } from "@/data/mock-data";
import type { SkinType } from "@/types";

const CONCERN_OPTIONS = [
  "Mild dehydration",
  "Uneven texture",
  "Occasional dullness",
  "Redness",
  "Fine lines",
  "Visible pores",
  "Oiliness in T-zone",
  "Dark spots",
];

const SENSITIVITY_OPTIONS = [
  "Added fragrance",
  "Denatured alcohol",
  "Essential oils",
  "Strong exfoliating acids",
  "Synthetic dyes",
];

export default function SkinIntelligencePage() {
  const [skinType, setSkinType] = useState<SkinType>(SAMPLE_PROFILE.skinType);
  const [concerns, setConcerns] = useState<string[]>(SAMPLE_PROFILE.skinConcerns);
  const [sensitivities, setSensitivities] = useState<string[]>(
    SAMPLE_PROFILE.allergies,
  );
  const [photo, setPhoto] = useState<{
    url: string;
    name: string;
    size: number;
  } | null>(null);
  const [analysisReady, setAnalysisReady] = useState(true);
  const [running, setRunning] = useState(false);

  const toggleItem = (
    list: string[],
    setList: (next: string[]) => void,
    item: string,
  ) => {
    setList(
      list.includes(item) ? list.filter((i) => i !== item) : [...list, item],
    );
  };

  const runPreviewAnalysis = () => {
    setRunning(true);
    setTimeout(() => {
      setAnalysisReady(true);
      setRunning(false);
    }, 500);
  };

  return (
    <AppShell
      eyebrow="Module 01 · Cosmetic Insights"
      title="AI Skin Intelligence"
      actions={
        <Button
          variant="burgundy"
          isLoading={running}
          onClick={runPreviewAnalysis}
          leftIcon={<Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />}
        >
          Refresh Sample Insights
        </Button>
      }
    >
      <PageMotion className="space-y-8 pb-10">
        {/* Non-Medical Disclaimer */}
        <div
          role="note"
          className="flex items-start gap-3 border border-amber/30 bg-amber-soft/75 px-5 py-4 text-xs leading-relaxed text-espresso"
        >
          <ShieldAlert
            className="mt-0.5 h-4 w-4 shrink-0 text-amber"
            strokeWidth={1.6}
          />
          <span>
            <strong>Cosmetic insights only — not medical diagnosis.</strong>{" "}
            VEYRA provides beauty and skincare education using sample data in
            preview mode. For persistent skin conditions, please consult a
            qualified dermatologist.
          </span>
        </div>

        <SampleDataBanner />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Skin Profile Preferences */}
          <section className="space-y-7 border border-champagne bg-alabaster p-7 lg:col-span-6">
            <div>
              <p className="label-caps text-burgundy">Your Skin Profile</p>
              <h2 className="mt-1 font-display text-3xl font-medium text-espresso">
                Type, Concerns &amp; Sensitivities
              </h2>
            </div>

            <Select
              label="Primary Skin Type"
              value={skinType}
              onChange={(e) => setSkinType(e.target.value as SkinType)}
              options={[
                { value: "normal", label: "Normal" },
                { value: "dry", label: "Dry" },
                { value: "oily", label: "Oily" },
                { value: "combination", label: "Combination" },
                { value: "sensitive", label: "Sensitive" },
              ]}
            />

            <div>
              <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-espresso">
                Skin Concerns
              </p>
              <div className="flex flex-wrap gap-2">
                {CONCERN_OPTIONS.map((item) => {
                  const active = concerns.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleItem(concerns, setConcerns, item)}
                      className="cursor-pointer"
                    >
                      <Badge variant={active ? "burgundy" : "outline"} size="md">
                        {item}
                      </Badge>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-espresso">
                Avoid / Sensitivity Preferences
              </p>
              <div className="flex flex-wrap gap-2">
                {SENSITIVITY_OPTIONS.map((item) => {
                  const active = sensitivities.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() =>
                        toggleItem(sensitivities, setSensitivities, item)
                      }
                      className="cursor-pointer"
                    >
                      <Badge variant={active ? "espresso" : "outline"} size="md">
                        {item}
                      </Badge>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Consent-Gated Image Upload */}
          <div className="lg:col-span-6">
            <ConsentUploadBox
              title="Optional Skin Photo Upload"
              purpose="Explain why: Facial photos help future FastAPI computer-vision models estimate surface hydration cues and redness zones. Photos stay local during preview."
              previewUrl={photo?.url ?? null}
              fileName={photo?.name}
              fileSizeBytes={photo?.size}
              onSelect={(file, url) =>
                setPhoto({ url, name: file.name, size: file.size })
              }
              onRemove={() => setPhoto(null)}
            />
          </div>
        </div>

        {/* Sample Analysis Results with Confidence Indicators */}
        {analysisReady && (
          <section className="border border-champagne bg-alabaster p-7 sm:p-9">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-champagne pb-4">
              <div>
                <p className="label-caps text-burgundy">
                  Sample Cosmetic Readout · Estimated Confidence Shown
                </p>
                <h2 className="mt-1 font-display text-3xl font-medium text-espresso">
                  Overview for {skinType.charAt(0).toUpperCase() + skinType.slice(1)}{" "}
                  Skin
                </h2>
              </div>
              <Badge variant="rose" size="md">
                {photo ? "Photo Ready (Local)" : "Profile-Based Sample"}
              </Badge>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {SAMPLE_SKIN_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="bg-champagne-soft/55 p-5 border-t-2 border-burgundy/60"
                >
                  <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-umber">
                    {metric.label}
                  </p>
                  <p className="mt-2 font-display text-4xl font-medium text-espresso">
                    {metric.score}
                    <span className="text-base text-umber">/100</span>
                  </p>
                  <div className="mt-3 h-1.5 w-full bg-sand">
                    <div
                      className="h-full bg-burgundy transition-all duration-500"
                      style={{ width: `${metric.score}%` }}
                    />
                  </div>
                  <p className="mt-2 text-[10px] uppercase tracking-[0.14em] text-burgundy">
                    Confidence: {metric.confidence}% (est.)
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-charcoal">
                    {metric.note}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </PageMotion>
    </AppShell>
  );
}
