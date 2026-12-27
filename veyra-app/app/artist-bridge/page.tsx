"use client";

import { useState, type FormEvent } from "react";
import { Briefcase, Send, Sparkles } from "lucide-react";
import { AppShell } from "@/components/layout";
import { Badge, Button, SampleDataBanner } from "@/components/shared";
import { PageMotion } from "@/components/ui";
import { SAMPLE_ARTIST_CLIENTS } from "@/data/mock-data";
import { formatLabel } from "@/lib/utils";
import type { ArtistClient } from "@/types";

export default function ArtistBridgePage() {
  const [clients, setClients] = useState<ArtistClient[]>(SAMPLE_ARTIST_CLIENTS);
  const [activeId, setActiveId] = useState(SAMPLE_ARTIST_CLIENTS[0].id);
  const [draft, setDraft] = useState("");

  const activeClient = clients.find((c) => c.id === activeId) ?? clients[0];

  const sendReply = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!draft.trim()) return;
    setClients((prev) =>
      prev.map((c) =>
        c.id === activeClient.id
          ? {
              ...c,
              messages: [
                ...c.messages,
                {
                  id: `msg-${c.messages.length + 1}`,
                  sender: "artist",
                  text: draft.trim(),
                  time: "Just now",
                },
              ],
            }
          : c,
      ),
    );
    setDraft("");
  };

  return (
    <AppShell
      eyebrow="Module 18 · Professional Workspace"
      title="Artist–AI Bridge"
    >
      <PageMotion className="space-y-8 pb-10">
        <SampleDataBanner message="Artist studio preview: Connect client beauty profiles with AI prep briefs and direct consultation messaging." />

        <div className="grid gap-7 lg:grid-cols-12">
          {/* Client Roster */}
          <aside className="space-y-3 lg:col-span-4">
            <p className="label-caps flex items-center gap-2 text-burgundy">
              <Briefcase className="h-3.5 w-3.5" />
              Upcoming Clients
            </p>
            {clients.map((client) => {
              const selected = client.id === activeId;
              return (
                <button
                  key={client.id}
                  type="button"
                  onClick={() => setActiveId(client.id)}
                  className={`w-full border p-5 text-left transition-colors cursor-pointer ${
                    selected
                      ? "border-burgundy bg-espresso text-ivory"
                      : "border-champagne bg-alabaster text-espresso hover:border-rose"
                  }`}
                >
                  <p className="font-display text-2xl font-medium">{client.name}</p>
                  <p className={`mt-1 text-xs ${selected ? "text-rose-light" : "text-burgundy"}`}>
                    {client.occasion}
                  </p>
                  <p className={`mt-2 text-[11px] ${selected ? "text-champagne/65" : "text-umber"}`}>
                    {client.eventDate} · {formatLabel(client.skinType)} skin
                  </p>
                </button>
              );
            })}
          </aside>

          {/* Active Client Dossier + AI Brief + Chat */}
          <section className="space-y-6 lg:col-span-8">
            <div className="border border-champagne bg-alabaster p-6 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-champagne pb-4">
                <div>
                  <h2 className="font-display text-3xl font-medium text-espresso">
                    {activeClient.name}
                  </h2>
                  <p className="text-xs text-umber">
                    {activeClient.occasion} · {activeClient.eventDate}
                  </p>
                </div>
                <Badge variant="rose">Saved Look: {activeClient.savedLook}</Badge>
              </div>

              <dl className="mt-5 grid gap-4 sm:grid-cols-3 text-xs">
                <div>
                  <dt className="uppercase tracking-[0.16em] text-umber">Skin &amp; Undertone</dt>
                  <dd className="mt-1 font-medium text-espresso">
                    {formatLabel(activeClient.skinType)} · {formatLabel(activeClient.undertone)}
                  </dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.16em] text-umber">Allergies</dt>
                  <dd className="mt-1 font-medium text-crimson">
                    {activeClient.allergies.join(", ")}
                  </dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.16em] text-umber">Preferences</dt>
                  <dd className="mt-1 text-charcoal">
                    {activeClient.preferences.join(" · ")}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 border-l-2 border-burgundy bg-champagne-soft/60 p-4">
                <p className="label-caps flex items-center gap-2 text-burgundy">
                  <Sparkles className="h-3.5 w-3.5" />
                  AI Prep Suggestions for Artist (Sample)
                </p>
                <ul className="mt-3 space-y-2 text-xs text-charcoal">
                  {activeClient.aiNotes.map((note) => (
                    <li key={note}>• {note}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Client Messaging */}
            <div className="border border-champagne bg-alabaster">
              <div className="border-b border-champagne px-6 py-3.5">
                <p className="label-caps text-burgundy">Client Messages</p>
              </div>
              <div className="space-y-4 p-6">
                {activeClient.messages.map((m) => (
                  <div
                    key={m.id}
                    className={`flex flex-col ${m.sender === "artist" ? "items-end" : "items-start"}`}
                  >
                    <div
                      className={`max-w-[82%] px-4 py-3 text-sm ${
                        m.sender === "artist"
                          ? "bg-espresso text-ivory"
                          : "bg-champagne-soft text-charcoal"
                      }`}
                    >
                      {m.text}
                    </div>
                    <span className="mt-1 text-[10px] text-umber">{m.time}</span>
                  </div>
                ))}
              </div>
              <form
                onSubmit={sendReply}
                className="flex gap-3 border-t border-champagne bg-ivory p-4"
              >
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Write a prep note or reply to client…"
                  className="h-10 flex-1 border border-sand bg-alabaster px-4 text-sm text-espresso focus:border-burgundy focus:outline-none"
                />
                <Button type="submit" variant="burgundy" size="md">
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </div>
          </section>
        </div>
      </PageMotion>
    </AppShell>
  );
}
