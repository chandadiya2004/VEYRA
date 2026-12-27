"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ShieldCheck } from "lucide-react";
import { AppShell } from "@/components/layout";
import { Badge, Button, SampleDataBanner, Select, buttonClasses } from "@/components/shared";
import { PageMotion } from "@/components/ui";
import { API_CONFIG } from "@/lib/api";

export default function SettingsPage() {
  const [facialConsentDefault, setFacialConsentDefault] = useState(false);
  const [expiryAlerts, setExpiryAlerts] = useState(true);
  const [routineReminders, setRoutineReminders] = useState(true);
  const [language, setLanguage] = useState("en");
  const [saved, setSaved] = useState(false);

  return (
    <AppShell
      eyebrow="System & Privacy"
      title="Settings"
      actions={
        <Link href="/profile" className={buttonClasses({ variant: "outline", size: "sm" })}>
          Edit Beauty Profile
        </Link>
      }
    >
      <PageMotion className="max-w-3xl space-y-8 pb-10">
        <SampleDataBanner />

        {saved && (
          <div className="flex items-center gap-2 border-l-2 border-sage bg-sage-soft px-4 py-3 text-xs text-sage">
            <Check className="h-4 w-4" />
            Privacy and studio preferences updated locally.
          </div>
        )}

        <section className="space-y-5 border border-champagne bg-alabaster p-7">
          <div className="flex items-center gap-2.5 border-b border-champagne pb-3">
            <ShieldCheck className="h-5 w-5 text-burgundy" />
            <h2 className="font-display text-3xl font-medium text-espresso">
              Privacy &amp; Facial Data Controls
            </h2>
          </div>

          <label className="flex items-start justify-between gap-4 border-b border-champagne/70 pb-4 cursor-pointer">
            <div>
              <p className="text-sm font-medium text-espresso">Require consent before every image upload</p>
              <p className="text-xs text-umber">Recommended. Always asks permission and explains usage before selecting a facial photo.</p>
            </div>
            <input
              type="checkbox"
              checked={!facialConsentDefault}
              onChange={(e) => setFacialConsentDefault(!e.target.checked)}
              className="mt-1 h-4 w-4 accent-burgundy"
            />
          </label>

          <label className="flex items-start justify-between gap-4 border-b border-champagne/70 pb-4 cursor-pointer">
            <div>
              <p className="text-sm font-medium text-espresso">Product expiry notifications</p>
              <p className="text-xs text-umber">Surface warnings for products within 90 days of expiration.</p>
            </div>
            <input
              type="checkbox"
              checked={expiryAlerts}
              onChange={(e) => setExpiryAlerts(e.target.checked)}
              className="mt-1 h-4 w-4 accent-burgundy"
            />
          </label>

          <label className="flex items-start justify-between gap-4 cursor-pointer">
            <div>
              <p className="text-sm font-medium text-espresso">Daily routine &amp; event reminders</p>
              <p className="text-xs text-umber">Show upcoming occasions on your dashboard overview.</p>
            </div>
            <input
              type="checkbox"
              checked={routineReminders}
              onChange={(e) => setRoutineReminders(e.target.checked)}
              className="mt-1 h-4 w-4 accent-burgundy"
            />
          </label>
        </section>

        <section className="space-y-4 border border-champagne bg-alabaster p-7">
          <h2 className="font-display text-3xl font-medium text-espresso">
            Language &amp; API Integration
          </h2>
          <Select
            label="Preferred Assistant Language"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            options={[
              { value: "en", label: "English" },
              { value: "hi", label: "हिन्दी (Hindi)" },
              { value: "bn", label: "বাংলা (Bengali)" },
            ]}
          />

          <div className="flex items-center justify-between border border-champagne bg-champagne-soft/50 px-4 py-3 text-xs">
            <div>
              <p className="font-medium text-espresso">Python FastAPI Backend</p>
              <p className="font-mono text-[11px] text-umber">
                NEXT_PUBLIC_API_URL={API_CONFIG.baseUrl || "(not set — preview mode)"}
              </p>
            </div>
            <Badge variant={API_CONFIG.isConfigured ? "sage" : "amber"}>
              {API_CONFIG.isConfigured ? "Configured" : "Mock Fallback"}
            </Badge>
          </div>

          <Button
            variant="burgundy"
            onClick={() => {
              setSaved(true);
              setTimeout(() => setSaved(false), 3000);
            }}
          >
            Save Settings
          </Button>
        </section>
      </PageMotion>
    </AppShell>
  );
}
