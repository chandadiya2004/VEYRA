"use client";

import { useState } from "react";
import { Bookmark, Eye, Search } from "lucide-react";
import { AppShell } from "@/components/layout";
import {
  Badge,
  Button,
  EmptyState,
  Input,
  Modal,
  SampleDataBanner,
} from "@/components/shared";
import { SAMPLE_RECOMMENDATIONS } from "@/lib/mock";
import { formatDisplayDate, formatLabel } from "@/lib/utils";
import type { RecommendationCategory, RecommendationRecord } from "@/types";

const FILTER_TABS: Array<{
  value: "all" | "saved" | RecommendationCategory;
  label: string;
}> = [
  { value: "all", label: "All" },
  { value: "saved", label: "Saved" },
  { value: "routine", label: "Routine" },
  { value: "makeup", label: "Makeup" },
  { value: "hairstyle", label: "Hairstyle" },
  { value: "jewellery", label: "Jewellery" },
];

export default function HistoryPage() {
  const [records, setRecords] = useState<RecommendationRecord[]>(
    SAMPLE_RECOMMENDATIONS,
  );
  const [activeFilter, setActiveFilter] = useState<
    "all" | "saved" | RecommendationCategory
  >("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRecord, setSelectedRecord] =
    useState<RecommendationRecord | null>(null);

  const visibleRecords = records.filter((rec) => {
    const matchesTab =
      activeFilter === "all"
        ? true
        : activeFilter === "saved"
          ? rec.isSaved
          : rec.category === activeFilter;

    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      rec.title.toLowerCase().includes(q) ||
      rec.question.toLowerCase().includes(q) ||
      rec.summary.toLowerCase().includes(q);

    return matchesTab && matchesSearch;
  });

  const toggleSaved = (id: string) => {
    setRecords((prev) =>
      prev.map((rec) =>
        rec.id === id ? { ...rec, isSaved: !rec.isSaved } : rec,
      ),
    );
    setSelectedRecord((prev) =>
      prev && prev.id === id ? { ...prev, isSaved: !prev.isSaved } : prev,
    );
  };

  return (
    <AppShell eyebrow="Beauty Archive" title="Suggestion History">
      <div className="space-y-8 pb-10">
        <SampleDataBanner message="Preview archive: Example past questions and recommendations are shown here while the Python FastAPI history API is not yet connected." />

        {/* Editorial Filter Strip */}
        <div className="flex flex-col gap-5 border-b border-champagne pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="flex items-center gap-6 overflow-x-auto pb-1"
            role="tablist"
            aria-label="Filter recommendation history"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(tab.value)}
                  className={`relative shrink-0 pb-2 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                    active
                      ? "text-espresso"
                      : "text-umber hover:text-burgundy"
                  }`}
                >
                  {tab.label}
                  {active && (
                    <span
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-burgundy"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="w-full lg:w-72">
            <Input
              aria-label="Search suggestion history"
              placeholder="Search past looks or questions…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              leftIcon={<Search className="h-4 w-4" strokeWidth={1.5} />}
            />
          </div>
        </div>

        {/* Archive List */}
        {visibleRecords.length === 0 ? (
          <EmptyState
            title="No archived suggestions found"
            description="Adjust your filters or explore the AI Assistant to build your personal recommendation archive."
            action={
              <Button
                variant="outline"
                onClick={() => {
                  setActiveFilter("all");
                  setSearchQuery("");
                }}
              >
                Show All Records
              </Button>
            }
          />
        ) : (
          <div className="divide-y divide-champagne border-b border-champagne">
            {visibleRecords.map((rec) => (
              <article
                key={rec.id}
                className="grid gap-5 py-7 transition-colors hover:bg-champagne-soft/40 sm:px-4 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-2">
                  <Badge variant="rose">{formatLabel(rec.category)}</Badge>
                  <p className="mt-2 text-xs text-umber">
                    {formatDisplayDate(rec.createdAt)}
                  </p>
                </div>

                <div className="lg:col-span-7">
                  <p className="font-display text-lg italic text-burgundy">
                    &ldquo;{rec.question}&rdquo;
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-medium text-espresso sm:text-3xl">
                    {rec.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-umber">
                    {rec.summary}
                  </p>
                </div>

                <div className="flex items-center gap-3 lg:col-span-3 lg:justify-end">
                  <button
                    type="button"
                    onClick={() => toggleSaved(rec.id)}
                    className="focus-ring inline-flex h-10 w-10 items-center justify-center border border-sand bg-ivory text-burgundy transition-colors hover:bg-burgundy hover:text-ivory cursor-pointer"
                    aria-label={rec.isSaved ? "Remove bookmark" : "Save look"}
                  >
                    <Bookmark
                      className="h-4 w-4"
                      strokeWidth={1.5}
                      fill={rec.isSaved ? "currentColor" : "none"}
                    />
                  </button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedRecord(rec)}
                    leftIcon={<Eye className="h-3.5 w-3.5" strokeWidth={1.5} />}
                  >
                    View
                  </Button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Recommendation Reader Modal */}
      <Modal
        open={Boolean(selectedRecord)}
        onClose={() => setSelectedRecord(null)}
        title={selectedRecord?.title ?? "Recommendation"}
        description={
          selectedRecord
            ? `${formatLabel(selectedRecord.category)} · ${formatDisplayDate(selectedRecord.createdAt)}`
            : undefined
        }
        size="lg"
        footer={
          selectedRecord && (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => toggleSaved(selectedRecord.id)}
                leftIcon={
                  <Bookmark
                    className="h-3.5 w-3.5"
                    strokeWidth={1.5}
                    fill={selectedRecord.isSaved ? "currentColor" : "none"}
                  />
                }
              >
                {selectedRecord.isSaved ? "Saved" : "Save"}
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => setSelectedRecord(null)}
              >
                Close
              </Button>
            </>
          )
        }
      >
        {selectedRecord && (
          <div className="space-y-6">
            <div className="border-l-2 border-burgundy bg-champagne-soft/65 px-5 py-4">
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-umber">
                Original Question
              </p>
              <p className="mt-1 font-display text-xl italic text-espresso">
                &ldquo;{selectedRecord.question}&rdquo;
              </p>
            </div>

            <div className="whitespace-pre-line text-sm leading-[1.85] text-charcoal">
              {selectedRecord.fullResponse}
            </div>

            <div className="flex flex-wrap gap-2 border-t border-champagne pt-4">
              {selectedRecord.tags.map((tag) => (
                <Badge key={tag} variant="beige">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </AppShell>
  );
}
