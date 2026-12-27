"use client";

import { useState, type FormEvent } from "react";
import { Check, MapPin, Pencil, Save } from "lucide-react";
import { AppShell } from "@/components/layout";
import {
  Badge,
  Button,
  Input,
  SampleDataBanner,
  Select,
  Textarea,
} from "@/components/shared";
import { SAMPLE_PROFILE } from "@/lib/mock";
import { formatLabel, getInitials } from "@/lib/utils";
import type {
  BudgetPreference,
  HairType,
  OccasionPreference,
  SkinType,
  UserProfile,
  WeatherPreference,
} from "@/types";

const WEATHER_OPTIONS: WeatherPreference[] = [
  "humid",
  "dry",
  "cold",
  "hot",
  "temperate",
];

const OCCASION_OPTIONS: OccasionPreference[] = [
  "everyday",
  "work",
  "evening",
  "wedding",
  "festive",
  "travel",
];

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile>(SAMPLE_PROFILE);
  const [isEditing, setIsEditing] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [allergiesText, setAllergiesText] = useState(
    SAMPLE_PROFILE.allergies.join(", "),
  );
  const [sensitivitiesText, setSensitivitiesText] = useState(
    SAMPLE_PROFILE.sensitivities.join(", "),
  );
  const [stylingText, setStylingText] = useState(
    SAMPLE_PROFILE.stylingPreferences.join(", "),
  );

  const toggleWeather = (value: WeatherPreference) => {
    setProfile((prev) => ({
      ...prev,
      preferredWeather: prev.preferredWeather.includes(value)
        ? prev.preferredWeather.filter((item) => item !== value)
        : [...prev.preferredWeather, value],
    }));
  };

  const toggleOccasion = (value: OccasionPreference) => {
    setProfile((prev) => ({
      ...prev,
      preferredOccasions: prev.preferredOccasions.includes(value)
        ? prev.preferredOccasions.filter((item) => item !== value)
        : [...prev.preferredOccasions, value],
    }));
  };

  const handleSave = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setProfile((prev) => ({
      ...prev,
      allergies: allergiesText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      sensitivities: sensitivitiesText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      stylingPreferences: stylingText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      updatedAt: new Date().toISOString(),
    }));
    setIsEditing(false);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <AppShell
      eyebrow="Identity & Preferences"
      title="My Profile"
      actions={
        isEditing ? (
          <Button variant="outline" size="sm" onClick={() => setIsEditing(false)}>
            Cancel
          </Button>
        ) : (
          <Button
            variant="primary"
            size="md"
            onClick={() => setIsEditing(true)}
            leftIcon={<Pencil className="h-3.5 w-3.5" strokeWidth={1.5} />}
          >
            Edit Profile
          </Button>
        )
      }
    >
      <div className="space-y-8 pb-10">
        <SampleDataBanner message="Preview profile: Edits are saved in browser state only until the Python FastAPI profile endpoint is connected." />

        {savedNotice && (
          <div
            role="status"
            className="flex items-center gap-2.5 border-l-2 border-sage bg-sage-soft px-4 py-3 text-xs font-medium text-sage"
          >
            <Check className="h-4 w-4" strokeWidth={1.7} />
            Your studio preferences have been updated for this preview session.
          </div>
        )}

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Deep Espresso Dossier Card */}
          <aside className="lg:col-span-4">
            <div className="bg-espresso p-8 text-ivory lg:sticky lg:top-8">
              <div className="inline-flex h-16 w-16 items-center justify-center border border-rose-light/50 bg-burgundy font-display text-2xl text-ivory">
                {getInitials(profile.fullName)}
              </div>
              <h2 className="mt-6 font-display text-3xl font-medium text-ivory">
                {profile.fullName}
              </h2>
              <p className="mt-1 text-xs text-champagne/70">{profile.email}</p>
              {profile.location && (
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-rose-light">
                  <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} />
                  {profile.location}
                </p>
              )}

              {profile.bio && (
                <p className="mt-6 border-t border-ivory/12 pt-5 text-sm leading-relaxed text-champagne/80 italic font-display text-lg">
                  &ldquo;{profile.bio}&rdquo;
                </p>
              )}

              <dl className="mt-7 space-y-3 border-t border-ivory/12 pt-6 text-xs">
                <div className="flex justify-between">
                  <dt className="uppercase tracking-[0.16em] text-champagne/55">
                    Skin
                  </dt>
                  <dd className="text-ivory">{formatLabel(profile.skinType)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="uppercase tracking-[0.16em] text-champagne/55">
                    Hair
                  </dt>
                  <dd className="text-ivory">{formatLabel(profile.hairType)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="uppercase tracking-[0.16em] text-champagne/55">
                    Budget
                  </dt>
                  <dd className="text-ivory">
                    {formatLabel(profile.budgetPreference)}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>

          {/* Right Form Dossier */}
          <form onSubmit={handleSave} className="space-y-10 lg:col-span-8">
            <section className="space-y-5 border-b border-champagne pb-9">
              <p className="label-caps text-burgundy">01 · Personal Details</p>
              <div className="grid gap-5 sm:grid-cols-2">
                <Input
                  label="Full Name"
                  disabled={!isEditing}
                  value={profile.fullName}
                  onChange={(e) =>
                    setProfile((prev) => ({ ...prev, fullName: e.target.value }))
                  }
                />
                <Input
                  label="Email Address"
                  type="email"
                  disabled={!isEditing}
                  value={profile.email}
                  onChange={(e) =>
                    setProfile((prev) => ({ ...prev, email: e.target.value }))
                  }
                />
              </div>
              <Input
                label="City / Region"
                disabled={!isEditing}
                value={profile.location ?? ""}
                onChange={(e) =>
                  setProfile((prev) => ({ ...prev, location: e.target.value }))
                }
              />
              <Textarea
                label="Beauty Aesthetic Note"
                disabled={!isEditing}
                rows={3}
                value={profile.bio ?? ""}
                onChange={(e) =>
                  setProfile((prev) => ({ ...prev, bio: e.target.value }))
                }
              />
            </section>

            <section className="space-y-5 border-b border-champagne pb-9">
              <p className="label-caps text-burgundy">
                02 · Skin, Hair &amp; Sensitivities
              </p>
              <div className="grid gap-5 sm:grid-cols-3">
                <Select
                  label="Skin Type"
                  disabled={!isEditing}
                  value={profile.skinType}
                  onChange={(e) =>
                    setProfile((prev) => ({
                      ...prev,
                      skinType: e.target.value as SkinType,
                    }))
                  }
                  options={[
                    { value: "normal", label: "Normal" },
                    { value: "dry", label: "Dry" },
                    { value: "oily", label: "Oily" },
                    { value: "combination", label: "Combination" },
                    { value: "sensitive", label: "Sensitive" },
                  ]}
                />
                <Select
                  label="Hair Type"
                  disabled={!isEditing}
                  value={profile.hairType}
                  onChange={(e) =>
                    setProfile((prev) => ({
                      ...prev,
                      hairType: e.target.value as HairType,
                    }))
                  }
                  options={[
                    { value: "straight", label: "Straight" },
                    { value: "wavy", label: "Wavy" },
                    { value: "curly", label: "Curly" },
                    { value: "coily", label: "Coily" },
                    { value: "fine", label: "Fine" },
                    { value: "thick", label: "Thick" },
                  ]}
                />
                <Select
                  label="Budget Preference"
                  disabled={!isEditing}
                  value={profile.budgetPreference}
                  onChange={(e) =>
                    setProfile((prev) => ({
                      ...prev,
                      budgetPreference: e.target.value as BudgetPreference,
                    }))
                  }
                  options={[
                    { value: "budget", label: "Budget-Friendly" },
                    { value: "mid_range", label: "Mid-Range" },
                    { value: "luxury", label: "Luxury" },
                    { value: "flexible", label: "Flexible" },
                  ]}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Input
                  label="Allergies"
                  disabled={!isEditing}
                  hint="Separate entries with commas."
                  value={allergiesText}
                  onChange={(e) => setAllergiesText(e.target.value)}
                />
                <Input
                  label="Ingredient Sensitivities"
                  disabled={!isEditing}
                  hint="Separate entries with commas."
                  value={sensitivitiesText}
                  onChange={(e) => setSensitivitiesText(e.target.value)}
                />
              </div>
            </section>

            <section className="space-y-6">
              <p className="label-caps text-burgundy">
                03 · Styling, Climate &amp; Occasions
              </p>

              <Input
                label="Styling Preferences"
                disabled={!isEditing}
                hint="e.g. Soft minimalist, Warm neutral tones, Dewy finish"
                value={stylingText}
                onChange={(e) => setStylingText(e.target.value)}
              />

              <div>
                <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-espresso">
                  Typical Weather / Climate
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {WEATHER_OPTIONS.map((item) => {
                    const selected = profile.preferredWeather.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        disabled={!isEditing}
                        onClick={() => toggleWeather(item)}
                        className={`cursor-pointer disabled:cursor-default`}
                      >
                        <Badge
                          size="md"
                          variant={selected ? "burgundy" : "outline"}
                        >
                          {formatLabel(item)}
                        </Badge>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-espresso">
                  Primary Occasions
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {OCCASION_OPTIONS.map((item) => {
                    const selected = profile.preferredOccasions.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        disabled={!isEditing}
                        onClick={() => toggleOccasion(item)}
                        className="cursor-pointer disabled:cursor-default"
                      >
                        <Badge
                          size="md"
                          variant={selected ? "espresso" : "outline"}
                        >
                          {formatLabel(item)}
                        </Badge>
                      </button>
                    );
                  })}
                </div>
              </div>

              {isEditing && (
                <div className="flex justify-end border-t border-champagne pt-6">
                  <Button
                    type="submit"
                    variant="burgundy"
                    size="lg"
                    leftIcon={<Save className="h-4 w-4" strokeWidth={1.5} />}
                  >
                    Save Preferences
                  </Button>
                </div>
              )}
            </section>
          </form>
        </div>
      </div>
    </AppShell>
  );
}
