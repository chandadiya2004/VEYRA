"use client";

import { useState, type FormEvent } from "react";
import { CalendarDays, Plus, Trash2 } from "lucide-react";
import { AppShell } from "@/components/layout";
import {
  Badge,
  Button,
  Input,
  SampleDataBanner,
  Select,
  Textarea,
} from "@/components/shared";
import { PageMotion } from "@/components/ui";
import { SAMPLE_EVENTS, SAMPLE_ROUTINES } from "@/data/mock-data";
import { formatDisplayDate, formatLabel } from "@/lib/utils";
import type { BeautyEvent, OccasionPreference, WeatherPreference } from "@/types";

const OCCASIONS: OccasionPreference[] = [
  "wedding",
  "party",
  "office",
  "college",
  "casual",
  "festival",
];

const LOOK_BY_OCCASION: Record<OccasionPreference, string> = {
  wedding: "Luminous Satin Skin, Draped Rose Blush & Candlelit Gold Lid",
  party: "Espresso Tightline, Sculpted Glow & Rosewood Lip Oil",
  office: "Fresh Skin Tint, Brushed Brows & Sheer Neutral Balm",
  college: "Weightless SPF Glow, Cream Blush Tap & Soft Gloss",
  casual: "Hydrated No-Makeup Base with Softly Tinted Cheeks",
  festival: "Warm Champagne Shimmer, Defined Liner & Long-Wear Rose Lip",
  everyday: "Fresh Minimalist Skin & Tinted Balm",
  work: "Polished Neutral Matte & Soft Liner",
  evening: "Soft Burgundy Glow & Dewy Highlights",
  festive: "Radiant Gold Lid & Rose Cheek",
  travel: "Breathable Cream Blush & SPF Prep",
};

export default function PlannerPage() {
  const [events, setEvents] = useState<BeautyEvent[]>(SAMPLE_EVENTS);
  const [title, setTitle] = useState("");
  const [occasion, setOccasion] = useState<OccasionPreference>("wedding");
  const [date, setDate] = useState("2027-01-15");
  const [time, setTime] = useState("18:30");
  const [outfitColor, setOutfitColor] = useState("#632E3B");
  const [weather, setWeather] = useState<WeatherPreference>("humid");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleAddEvent = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Please add an event or routine name.");
      return;
    }
    setError(null);
    const next: BeautyEvent = {
      id: `evt-${events.length + 1}-${date}`,
      title: title.trim(),
      occasion,
      date,
      time,
      outfitColor,
      weather,
      notes: notes.trim() || "Planned inside VEYRA Beauty Planner.",
      suggestedLook: LOOK_BY_OCCASION[occasion],
      linkedProducts: ["Luminous Skin Tint — 04 Sand", "Soft Velvet Blush — Dusty Rose"],
    };
    setEvents((prev) => [next, ...prev]);
    setTitle("");
    setNotes("");
  };

  return (
    <AppShell
      eyebrow="Modules 06 & 08 · Lifestyle & Occasion Planner"
      title="Beauty Planner"
    >
      <PageMotion className="space-y-9 pb-10">
        <SampleDataBanner message="Preview planner: Events and routine schedules stay in your current browser session until connected to FastAPI." />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Occasion-Aware Look Planner Form */}
          <form
            onSubmit={handleAddEvent}
            className="space-y-4 border border-champagne bg-alabaster p-6 lg:col-span-5"
          >
            <div>
              <p className="label-caps text-burgundy">Occasion-Aware Planner</p>
              <h2 className="mt-1 font-display text-3xl font-medium text-espresso">
                Schedule a Look
              </h2>
            </div>

            {error && <p className="text-xs text-crimson">{error}</p>}

            <Input
              label="Event / Plan Title"
              placeholder="e.g. Cousin's Sangeet Night"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <div className="grid grid-cols-2 gap-3">
              <Select
                label="Occasion"
                value={occasion}
                onChange={(e) => setOccasion(e.target.value as OccasionPreference)}
                options={OCCASIONS.map((o) => ({ value: o, label: formatLabel(o) }))}
              />
              <Select
                label="Expected Weather"
                value={weather}
                onChange={(e) => setWeather(e.target.value as WeatherPreference)}
                options={[
                  { value: "humid", label: "Humid" },
                  { value: "hot", label: "Hot" },
                  { value: "cold", label: "Cold" },
                  { value: "rainy", label: "Rainy" },
                  { value: "temperate", label: "Temperate" },
                ]}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Input label="Date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              <Input label="Time" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-medium uppercase tracking-[0.16em] text-espresso">
                Outfit Color
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={outfitColor}
                  onChange={(e) => setOutfitColor(e.target.value)}
                  className="h-10 w-16 cursor-pointer border border-sand bg-ivory"
                />
                <span className="font-mono text-xs text-umber">{outfitColor}</span>
              </div>
            </div>

            <Textarea
              label="Notes"
              rows={2}
              placeholder="Lighting, dress neckline, hair plans…"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />

            <div className="border-l-2 border-burgundy bg-champagne-soft/65 px-4 py-3 text-xs">
              <p className="text-[10px] uppercase tracking-[0.16em] text-burgundy">
                Preview Look Match
              </p>
              <p className="mt-1 font-medium text-espresso">
                {LOOK_BY_OCCASION[occasion]}
              </p>
            </div>

            <Button
              type="submit"
              variant="burgundy"
              fullWidth
              leftIcon={<Plus className="h-4 w-4" />}
            >
              Add to Calendar
            </Button>
          </form>

          {/* Upcoming Calendar List */}
          <section className="space-y-5 lg:col-span-7">
            <div className="flex items-end justify-between border-b border-champagne pb-3">
              <div>
                <p className="label-caps flex items-center gap-2 text-burgundy">
                  <CalendarDays className="h-3.5 w-3.5" />
                  Agenda
                </p>
                <h2 className="mt-1 font-display text-3xl font-medium text-espresso">
                  Upcoming Plans ({events.length})
                </h2>
              </div>
            </div>

            <div className="space-y-4">
              {events.map((evt) => (
                <article
                  key={evt.id}
                  className="border border-champagne bg-alabaster p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span
                        className="mt-1.5 h-5 w-5 shrink-0 border border-sand"
                        style={{ backgroundColor: evt.outfitColor }}
                        title={`Outfit color ${evt.outfitColor}`}
                      />
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-2xl font-medium text-espresso">
                            {evt.title}
                          </h3>
                          <Badge variant="rose">{formatLabel(evt.occasion)}</Badge>
                          <Badge variant="beige">{formatLabel(evt.weather)}</Badge>
                        </div>
                        <p className="mt-1 text-xs text-umber">
                          {formatDisplayDate(evt.date)} at {evt.time}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setEvents((prev) => prev.filter((item) => item.id !== evt.id))
                      }
                      className="text-umber hover:text-crimson cursor-pointer"
                      aria-label={`Delete ${evt.title}`}
                    >
                      <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                  </div>

                  <p className="mt-4 border-t border-champagne pt-3 text-sm text-charcoal">
                    <strong>Suggested Look:</strong> {evt.suggestedLook}
                  </p>
                  <p className="mt-1 text-xs text-umber">{evt.notes}</p>
                </article>
              ))}
            </div>
          </section>
        </div>

        {/* Daily & Weekly Routine Schedules */}
        <section className="grid gap-6 md:grid-cols-2">
          {SAMPLE_ROUTINES.map((routine) => (
            <div key={routine.id} className="border border-champagne bg-champagne-soft/50 p-6">
              <div className="flex items-center justify-between">
                <Badge variant="espresso">{formatLabel(routine.timeOfDay)}</Badge>
                <span className="text-xs text-umber">{routine.estimatedMinutes} min</span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-medium text-espresso">
                {routine.title}
              </h3>
              <ol className="mt-4 space-y-2 text-xs text-charcoal">
                {routine.steps.map((s) => (
                  <li key={s.order} className="flex gap-2">
                    <span className="font-display text-sm text-burgundy">0{s.order}</span>
                    <span><strong>{s.title}:</strong> {s.productName}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </section>
      </PageMotion>
    </AppShell>
  );
}
