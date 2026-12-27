"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { AppShell } from "@/components/layout";
import { Badge, Button, SampleDataBanner } from "@/components/shared";
import { ConsentUploadBox, PageMotion } from "@/components/ui";
import { SAMPLE_TECHNIQUE_SCORES } from "@/data/mock-data";

export default function TechniqueEvaluatorPage() {
  const [photo, setPhoto] = useState<{ url: string; name: string; size: number } | null>(null);
  const [evaluated, setEvaluated] = useState(true);
  const [loading, setLoading] = useState(false);

  const runEval = () => {
    setLoading(true);
    setTimeout(() => {
      setEvaluated(true);
      setLoading(false);
    }, 500);
  };

  return (
    <AppShell
      eyebrow="Module 09 · Visual Feedback"
      title="Makeup Technique Evaluator"
      actions={
        <Button
          variant="burgundy"
          isLoading={loading}
          onClick={runEval}
          leftIcon={<Sparkles className="h-3.5 w-3.5" />}
        >
          Refresh Sample Evaluation
        </Button>
      }
    >
      <PageMotion className="space-y-8 pb-10">
        <SampleDataBanner message="Preview evaluation: Sample blending, symmetry, and application scores are shown below. Real computer-vision analysis connects later via Python FastAPI." />

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ConsentUploadBox
              title="Upload Makeup Look Photo"
              purpose="Explain why: Front-facing daylight photos allow future AI evaluation of blending edges, blush symmetry, and eyeliner balance."
              previewUrl={photo?.url ?? null}
              fileName={photo?.name}
              fileSizeBytes={photo?.size}
              onSelect={(file, url) => setPhoto({ url, name: file.name, size: file.size })}
              onRemove={() => setPhoto(null)}
            />
          </div>

          <div className="space-y-5 lg:col-span-7">
            <div className="flex items-center justify-between border-b border-champagne pb-3">
              <div>
                <p className="label-caps text-burgundy">Visual Feedback Cards</p>
                <h2 className="mt-1 font-display text-3xl font-medium text-espresso">
                  Technique Breakdown
                </h2>
              </div>
              <Badge variant="rose">Sample Feedback</Badge>
            </div>

            {evaluated && (
              <div className="grid gap-4 sm:grid-cols-2">
                {SAMPLE_TECHNIQUE_SCORES.map((item) => (
                  <div key={item.area} className="border border-champagne bg-alabaster p-5">
                    <div className="flex items-baseline justify-between">
                      <h3 className="font-display text-2xl font-medium text-espresso">
                        {item.area}
                      </h3>
                      <span className="font-display text-2xl text-burgundy">
                        {item.score}%
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full bg-champagne">
                      <div
                        className="h-full bg-burgundy"
                        style={{ width: `${item.score}%` }}
                      />
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-charcoal">
                      {item.feedback}
                    </p>
                    <p className="mt-3 border-t border-champagne pt-2.5 text-xs italic text-umber">
                      Tip: {item.tip}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </PageMotion>
    </AppShell>
  );
}
