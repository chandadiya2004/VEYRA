"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Badge, Button, Input, Logo, Select, buttonClasses } from "@/components/shared";
import { ConsentUploadBox } from "@/components/ui";
import { useToast } from "@/components/ui/ToastProvider";

const STEPS = [
  "Identity & Language",
  "Skin & Concerns",
  "Makeup & Goals",
  "Optional Photo",
];

export default function OnboardingPage() {
  const { notify } = useToast();
  const [step, setStep] = useState(0);
  const [name, setName] = useState("Aanya Mehta");
  const [ageRange, setAgeRange] = useState("22-27");
  const [language, setLanguage] = useState("en");
  const [skinType, setSkinType] = useState("combination");
  const [concerns, setConcerns] = useState<string[]>(["Mild dehydration"]);
  const [sensitivities, setSensitivities] = useState<string[]>(["Added fragrance"]);
  const [experience, setExperience] = useState("everyday");
  const [budget, setBudget] = useState("mid_range");
  const [goals, setGoals] = useState<string[]>(["Use what I already own"]);
  const [photo, setPhoto] = useState<{ url: string; name: string; size: number } | null>(null);
  const [done, setDone] = useState(false);

  const toggle = (list: string[], setter: (v: string[]) => void, item: string) => {
    setter(list.includes(item) ? list.filter((i) => i !== item) : [...list, item]);
  };

  if (done) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-ivory px-6 py-12 text-center">
        <div className="max-w-md rounded-2xl border border-champagne bg-alabaster p-10 shadow-sm">
          <CheckCircle2 className="mx-auto h-10 w-10 text-sage" strokeWidth={1.5} />
          <h1 className="mt-4 font-display text-4xl font-light text-plum">
            Welcome to VEYRA, {name.split(" ")[0]}.
          </h1>
          <p className="mt-3 text-sm text-umber">
            Your optional preferences are ready for this preview session. You can
            update or delete them anytime in Privacy &amp; Settings.
          </p>
          <Link href="/dashboard" className={`${buttonClasses({ variant: "primary", size: "lg", fullWidth: true })} mt-7`}>
            Enter Your Dashboard
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-ivory px-5 py-10 sm:px-10">
      <div className="mx-auto max-w-2xl">
        <div className="flex items-center justify-between">
          <Logo size="sm" showTagline />
          <Link href="/dashboard" className="text-xs uppercase tracking-[0.16em] text-umber hover:text-plum">
            Skip to Dashboard
          </Link>
        </div>

        {/* Progress Indicator */}
        <div className="mt-10">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-mauve">
            <span>Step {step + 1} of {STEPS.length}</span>
            <span>{STEPS[step]}</span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-champagne">
            <div
              className="h-full bg-plum transition-all duration-300"
              style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-champagne bg-alabaster p-7 sm:p-9 shadow-sm">
          {step === 0 && (
            <div className="space-y-5">
              <h1 className="font-display text-4xl font-light text-plum">Tell us a little about you.</h1>
              <p className="text-sm text-umber">Every question is optional and helps personalize VEYRA around you.</p>
              <Input label="Display Name" value={name} onChange={(e) => setName(e.target.value)} />
              <div className="grid gap-4 sm:grid-cols-2">
                <Select
                  label="Age Range (Optional)"
                  value={ageRange}
                  onChange={(e) => setAgeRange(e.target.value)}
                  options={[
                    { value: "18-21", label: "18–21" },
                    { value: "22-27", label: "22–27" },
                    { value: "28-35", label: "28–35" },
                    { value: "36-45", label: "36–45" },
                    { value: "46+", label: "46+" },
                  ]}
                />
                <Select
                  label="Preferred Language"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  options={[
                    { value: "en", label: "English" },
                    { value: "hi", label: "हिन्दी (Hindi)" },
                    { value: "bn", label: "বাংলা (Bengali)" },
                  ]}
                />
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-5">
              <h1 className="font-display text-4xl font-light text-plum">Skin &amp; sensitivity preferences.</h1>
              <Select
                label="Skin Type"
                value={skinType}
                onChange={(e) => setSkinType(e.target.value)}
                options={[
                  { value: "normal", label: "Normal" },
                  { value: "dry", label: "Dry" },
                  { value: "oily", label: "Oily" },
                  { value: "combination", label: "Combination" },
                  { value: "sensitive", label: "Sensitive" },
                ]}
              />
              <div>
                <p className="mb-2 text-xs font-medium uppercase tracking-[0.14em] text-plum">Concerns (Optional)</p>
                <div className="flex flex-wrap gap-2">
                  {["Mild dehydration", "Uneven texture", "Dullness", "Redness", "Visible pores"].map((c) => (
                    <button key={c} type="button" onClick={() => toggle(concerns, setConcerns, c)} className="cursor-pointer">
                      <Badge size="md" variant={concerns.includes(c) ? "burgundy" : "outline"}>{c}</Badge>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2 text-xs font-medium uppercase tracking-[0.14em] text-plum">Sensitivities (Optional)</p>
                <div className="flex flex-wrap gap-2">
                  {["Added fragrance", "Essential oils", "Denatured alcohol", "Strong acids"].map((s) => (
                    <button key={s} type="button" onClick={() => toggle(sensitivities, setSensitivities, s)} className="cursor-pointer">
                      <Badge size="md" variant={sensitivities.includes(s) ? "espresso" : "outline"}>{s}</Badge>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <h1 className="font-display text-4xl font-light text-plum">Makeup style &amp; goals.</h1>
              <div className="grid gap-4 sm:grid-cols-2">
                <Select
                  label="Makeup Experience"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  options={[
                    { value: "beginner", label: "Beginner" },
                    { value: "everyday", label: "Everyday User" },
                    { value: "enthusiast", label: "Enthusiast" },
                    { value: "pro", label: "Professional Artist" },
                  ]}
                />
                <Select
                  label="Budget Preference"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  options={[
                    { value: "budget", label: "Budget-Friendly" },
                    { value: "mid_range", label: "Mid-Range" },
                    { value: "luxury", label: "Luxury" },
                    { value: "flexible", label: "Flexible" },
                  ]}
                />
              </div>
              <div>
                <p className="mb-2 text-xs font-medium uppercase tracking-[0.14em] text-plum">Primary Goals</p>
                <div className="flex flex-wrap gap-2">
                  {["Use what I already own", "Learn step-by-step looks", "Plan wedding events", "Track product expiry", "Find my true shade"].map((g) => (
                    <button key={g} type="button" onClick={() => toggle(goals, setGoals, g)} className="cursor-pointer">
                      <Badge size="md" variant={goals.includes(g) ? "burgundy" : "outline"}>{g}</Badge>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h1 className="font-display text-4xl font-light text-plum">Optional facial photo.</h1>
              <p className="text-sm text-umber">
                You may skip this step freely. Any uploaded image requires explicit consent and stays local in preview mode.
              </p>
              <ConsentUploadBox
                title="Optional Beauty Reference Photo"
                purpose="Only used later for opt-in cosmetic observations & shade exploration."
                previewUrl={photo?.url ?? null}
                fileName={photo?.name}
                fileSizeBytes={photo?.size}
                onSelect={(file, url) => setPhoto({ url, name: file.name, size: file.size })}
                onRemove={() => setPhoto(null)}
              />
            </div>
          )}

          <div className="mt-8 flex items-center justify-between border-t border-champagne pt-6">
            <Button
              variant="ghost"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              leftIcon={<ArrowLeft className="h-4 w-4" />}
            >
              Back
            </Button>

            <div className="flex items-center gap-3">
              {step < STEPS.length - 1 ? (
                <>
                  <Button variant="ghost" onClick={() => setStep((s) => s + 1)}>
                    Skip
                  </Button>
                  <Button
                    variant="primary"
                    onClick={() => setStep((s) => s + 1)}
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                  >
                    Next
                  </Button>
                </>
              ) : (
                <Button
                  variant="burgundy"
                  onClick={() => {
                    setDone(true);
                    notify("Onboarding preferences saved for preview.", "success");
                  }}
                >
                  Finish Setup
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
