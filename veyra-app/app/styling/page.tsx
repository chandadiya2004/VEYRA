"use client";

import { useState, type ChangeEvent } from "react";
import Image from "next/image";
import { Camera, Gem, Palette, Scissors, Trash2, Upload } from "lucide-react";
import { AppShell } from "@/components/layout";
import { Badge, Button, SampleDataBanner } from "@/components/shared";
import { SAMPLE_STYLING_SUGGESTIONS } from "@/lib/mock";
import { formatFileSize } from "@/lib/utils";
import type { PhotoUploadItem } from "@/types";

export default function StylingPage() {
  const [facePhoto, setFacePhoto] = useState<PhotoUploadItem | null>(null);
  const [handPhoto, setHandPhoto] = useState<PhotoUploadItem | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleSelectPhoto =
    (slot: "face" | "hand") => (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;

      if (!file.type.startsWith("image/")) {
        setUploadError("Please choose an image file (JPG, PNG, or WEBP).");
        return;
      }

      if (file.size > 10 * 1024 * 1024) {
        setUploadError("Please choose an image under 10 MB.");
        return;
      }

      setUploadError(null);
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          const item: PhotoUploadItem = {
            id: `${slot}-${Date.now()}`,
            slot,
            fileName: file.name,
            fileSizeBytes: file.size,
            previewUrl: reader.result,
            uploadedAt: new Date().toISOString(),
          };
          if (slot === "face") setFacePhoto(item);
          else setHandPhoto(item);
        }
      };
      reader.readAsDataURL(file);
    };

  const hairstyles = SAMPLE_STYLING_SUGGESTIONS.filter(
    (s) => s.group === "hairstyle",
  );
  const jewellery = SAMPLE_STYLING_SUGGESTIONS.filter(
    (s) => s.group === "jewellery",
  );
  const makeup = SAMPLE_STYLING_SUGGESTIONS.filter((s) => s.group === "makeup");

  return (
    <AppShell
      eyebrow="Visual Atelier"
      title="Photo Styling"
      actions={
        (facePhoto || handPhoto) && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setFacePhoto(null);
              setHandPhoto(null);
              setUploadError(null);
            }}
            leftIcon={<Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />}
          >
            Clear All Photos
          </Button>
        )
      }
    >
      <div className="space-y-14 pb-10">
        <SampleDataBanner message="Preview studio: Photo analysis is not implemented yet. Uploaded images remain strictly inside your browser and are not sent to any server." />

        {uploadError && (
          <p
            role="alert"
            className="border-l-2 border-crimson bg-crimson-soft/70 px-4 py-3 text-xs text-crimson"
          >
            {uploadError}
          </p>
        )}

        {/* Side-by-Side Upload Frames */}
        <section className="grid gap-8 lg:grid-cols-2">
          {[
            {
              slot: "face" as const,
              title: "Face Portrait",
              subtitle: "For hairstyle silhouettes, earrings & makeup placement",
              photo: facePhoto,
              clear: () => setFacePhoto(null),
              placeholderImg: "/images/styling-portrait.jpg",
              placeholderAlt: "Reference beauty portrait",
            },
            {
              slot: "hand" as const,
              title: "Hand Close-Up",
              subtitle: "For ring proportions, nail tones & bracelet pairing",
              photo: handPhoto,
              clear: () => setHandPhoto(null),
              placeholderImg: "/images/jewellery-hands.jpg",
              placeholderAlt: "Reference hand and jewellery photograph",
            },
          ].map((panel) => (
            <div
              key={panel.slot}
              className="flex flex-col border border-champagne bg-alabaster"
            >
              <div className="flex items-start justify-between gap-4 border-b border-champagne px-6 py-5">
                <div>
                  <p className="label-caps text-burgundy">
                    {panel.slot === "face" ? "01 · Portrait" : "02 · Hands"}
                  </p>
                  <h2 className="mt-1 font-display text-3xl font-medium text-espresso">
                    {panel.title}
                  </h2>
                  <p className="mt-1 text-xs text-umber">{panel.subtitle}</p>
                </div>
                <Camera className="h-5 w-5 text-rose shrink-0" strokeWidth={1.4} />
              </div>

              {panel.photo ? (
                <div className="flex flex-1 flex-col">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-espresso">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={panel.photo.previewUrl}
                      alt={`Uploaded ${panel.slot} preview`}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-champagne bg-champagne-soft/50 px-6 py-4">
                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-espresso">
                        {panel.photo.fileName}
                      </p>
                      <p className="text-[10px] uppercase tracking-[0.14em] text-umber">
                        {formatFileSize(panel.photo.fileSizeBytes)} · Local Preview
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <label className="text-[11px] font-medium uppercase tracking-[0.16em] text-burgundy underline underline-offset-4 cursor-pointer hover:text-espresso">
                        Replace
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleSelectPhoto(panel.slot)}
                          className="sr-only"
                        />
                      </label>
                      <Button variant="danger" size="sm" onClick={panel.clear}>
                        Remove
                      </Button>
                    </div>
                  </div>
                </div>
              ) : (
                <label className="group relative flex aspect-[4/3] cursor-pointer flex-col items-center justify-center overflow-hidden bg-champagne-soft/60 text-center">
                  <Image
                    src={panel.placeholderImg}
                    alt={panel.placeholderAlt}
                    fill
                    sizes="(max-width: 1024px) 92vw, 44vw"
                    className="object-cover opacity-20 transition-opacity duration-300 group-hover:opacity-30"
                  />
                  <div className="relative z-10 flex flex-col items-center px-6">
                    <span className="inline-flex h-12 w-12 items-center justify-center border border-espresso/25 bg-ivory/90 text-burgundy transition-transform duration-300 group-hover:-translate-y-0.5">
                      <Upload className="h-5 w-5" strokeWidth={1.4} />
                    </span>
                    <span className="mt-4 font-display text-2xl font-medium text-espresso">
                      Upload {panel.title}
                    </span>
                    <span className="mt-1.5 text-xs text-umber">
                      Select a well-lit JPG, PNG, or WEBP image (max 10 MB)
                    </span>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleSelectPhoto(panel.slot)}
                    className="sr-only"
                  />
                </label>
              )}
            </div>
          ))}
        </section>

        {/* Curated Lookbook Suggestions */}
        <section className="space-y-12">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-champagne pb-5">
            <div>
              <p className="label-caps text-burgundy">Editorial Inspiration</p>
              <h2 className="mt-1.5 font-display text-3xl font-medium text-espresso sm:text-4xl">
                Styling Suggestions
              </h2>
            </div>
            <Badge variant="rose" size="md">
              Sample Preview Only
            </Badge>
          </div>

          <div className="grid gap-10 lg:grid-cols-3">
            {[
              { title: "Hairstyles", icon: Scissors, items: hairstyles },
              { title: "Earrings & Jewellery", icon: Gem, items: jewellery },
              { title: "Makeup Styling", icon: Palette, items: makeup },
            ].map(({ title, icon: Icon, items }) => (
              <div key={title} className="space-y-6">
                <div className="flex items-center gap-3 border-b border-champagne pb-3">
                  <Icon className="h-4 w-4 text-burgundy" strokeWidth={1.5} />
                  <h3 className="font-display text-2xl font-medium text-espresso">
                    {title}
                  </h3>
                </div>
                <div className="space-y-6">
                  {items.map((item) => (
                    <article
                      key={item.id}
                      className="bg-alabaster p-6 border-l-2 border-rose/50"
                    >
                      <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-burgundy">
                        {item.occasion}
                      </p>
                      <h4 className="mt-2 font-display text-2xl font-medium leading-snug text-espresso">
                        {item.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-umber">
                        {item.description}
                      </p>
                      <p className="mt-4 border-t border-champagne pt-3 text-xs italic text-charcoal/80">
                        {item.whyItWorks}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
