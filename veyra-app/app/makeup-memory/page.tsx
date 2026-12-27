"use client";

import { useState } from "react";
import { Bookmark, Eye, Heart, Star } from "lucide-react";
import { AppShell } from "@/components/layout";
import { Badge, Button, Modal, SampleDataBanner } from "@/components/shared";
import { PageMotion } from "@/components/ui";
import { SAMPLE_PRODUCTS, SAMPLE_RECOMMENDATIONS } from "@/data/mock-data";
import { formatDisplayDate, formatLabel } from "@/lib/utils";
import type { RecommendationRecord } from "@/types";

export default function MakeupMemoryPage() {
  const [looks, setLooks] = useState<RecommendationRecord[]>(SAMPLE_RECOMMENDATIONS);
  const [activeLook, setActiveLook] = useState<RecommendationRecord | null>(null);
  const [onlySaved, setOnlySaved] = useState(false);

  const visible = onlySaved ? looks.filter((l) => l.isSaved) : looks;
  const favorites = SAMPLE_PRODUCTS.filter((p) => p.isFavorite);

  const toggleSave = (id: string) => {
    setLooks((prev) =>
      prev.map((l) => (l.id === id ? { ...l, isSaved: !l.isSaved } : l)),
    );
  };

  return (
    <AppShell
      eyebrow="Module 07 · Personal Archive"
      title="Makeup Memory"
      actions={
        <Button
          variant={onlySaved ? "burgundy" : "outline"}
          size="sm"
          onClick={() => setOnlySaved((v) => !v)}
        >
          {onlySaved ? "Showing Saved Only" : "Filter Saved Looks"}
        </Button>
      }
    >
      <PageMotion className="space-y-9 pb-10">
        <SampleDataBanner />

        <div className="grid gap-6 md:grid-cols-2">
          {visible.map((look) => (
            <article key={look.id} className="flex flex-col justify-between border border-champagne bg-alabaster p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="rose">{formatLabel(look.category)}</Badge>
                  <span className="text-xs text-umber">
                    {formatDisplayDate(look.createdAt)}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-3xl font-medium text-espresso">
                  {look.title}
                </h2>
                <p className="mt-1 font-display text-lg italic text-burgundy">
                  &ldquo;{look.question}&rdquo;
                </p>
                <p className="mt-2 text-sm text-umber">{look.summary}</p>
                {look.rating && (
                  <div className="mt-3 flex items-center gap-1 text-burgundy">
                    {Array.from({ length: look.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                )}
                {look.feedback && (
                  <p className="mt-2 text-xs italic text-charcoal">
                    Note: &ldquo;{look.feedback}&rdquo;
                  </p>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-champagne pt-4">
                <button
                  type="button"
                  onClick={() => toggleSave(look.id)}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-burgundy cursor-pointer"
                >
                  <Bookmark
                    className="h-3.5 w-3.5"
                    fill={look.isSaved ? "currentColor" : "none"}
                  />
                  {look.isSaved ? "Saved" : "Save"}
                </button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setActiveLook(look)}
                  leftIcon={<Eye className="h-3.5 w-3.5" />}
                >
                  Revisit Look
                </Button>
              </div>
            </article>
          ))}
        </div>

        {/* Favorite Products Strip */}
        <section className="border-t border-champagne pt-8">
          <p className="label-caps flex items-center gap-2 text-burgundy">
            <Heart className="h-3.5 w-3.5 fill-current" />
            Favorite Products
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {favorites.map((p) => (
              <div key={p.id} className="border border-champagne bg-champagne-soft/55 p-5">
                <p className="text-[10px] uppercase tracking-[0.16em] text-burgundy">{p.brand}</p>
                <p className="mt-1 font-display text-xl font-medium text-espresso">{p.name}</p>
                <p className="mt-1 text-xs text-umber">{p.shade ?? formatLabel(p.category)}</p>
              </div>
            ))}
          </div>
        </section>
      </PageMotion>

      <Modal
        open={Boolean(activeLook)}
        onClose={() => setActiveLook(null)}
        title={activeLook?.title ?? "Saved Look"}
        description={activeLook ? formatDisplayDate(activeLook.createdAt) : undefined}
        size="lg"
      >
        {activeLook && (
          <div className="space-y-5 text-sm leading-relaxed text-charcoal">
            <p className="whitespace-pre-line">{activeLook.fullResponse}</p>
            {activeLook.usedProducts && (
              <div className="flex flex-wrap gap-2 border-t border-champagne pt-4">
                {activeLook.usedProducts.map((p) => (
                  <Badge key={p} variant="sage">
                    {p}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        )}
      </Modal>
    </AppShell>
  );
}
