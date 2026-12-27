"use client";

import { useState, type ChangeEvent } from "react";
import { ShieldCheck, Trash2, Upload } from "lucide-react";
import { formatFileSize } from "@/lib/utils";
import { Button } from "@/components/shared";

export interface ConsentUploadBoxProps {
  title: string;
  purpose: string;
  previewUrl: string | null;
  fileName?: string;
  fileSizeBytes?: number;
  onSelect: (file: File, previewUrl: string) => void;
  onRemove: () => void;
  consentText?: string;
  className?: string;
}

export function ConsentUploadBox({
  title,
  purpose,
  previewUrl,
  fileName,
  fileSizeBytes,
  onSelect,
  onRemove,
  consentText = "I understand this image stays locally in my browser preview and will only be used for optional cosmetic insights — never medical diagnosis.",
  className,
}: ConsentUploadBoxProps) {
  const [consented, setConsented] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image (JPG, PNG, or WEBP).");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("Image size must be under 10 MB.");
      return;
    }
    setError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onSelect(file, reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className={`border border-champagne bg-alabaster ${className ?? ""}`}>
      <div className="border-b border-champagne px-6 py-4">
        <p className="font-display text-2xl font-medium text-espresso">{title}</p>
        <p className="mt-1 text-xs leading-relaxed text-umber">{purpose}</p>
      </div>

      <div className="p-6 space-y-4">
        <label className="flex items-start gap-3 border border-champagne bg-champagne-soft/50 px-4 py-3 text-xs leading-relaxed text-charcoal cursor-pointer">
          <input
            type="checkbox"
            checked={consented}
            onChange={(e) => setConsented(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-burgundy shrink-0"
          />
          <span className="flex flex-col gap-1">
            <span className="inline-flex items-center gap-1.5 font-medium uppercase tracking-[0.12em] text-[10px] text-burgundy">
              <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.5} />
              Privacy &amp; Facial Image Consent
            </span>
            <span>{consentText}</span>
          </span>
        </label>

        {error && (
          <p role="alert" className="text-xs text-crimson">
            {error}
          </p>
        )}

        {previewUrl ? (
          <div className="border border-champagne">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-espresso">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewUrl}
                alt={`${title} preview`}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 bg-champagne-soft/45 px-4 py-3">
              <div className="min-w-0">
                <p className="truncate text-xs font-medium text-espresso">
                  {fileName ?? "Uploaded photo"}
                </p>
                {fileSizeBytes !== undefined && (
                  <p className="text-[10px] uppercase tracking-[0.14em] text-umber">
                    {formatFileSize(fileSizeBytes)} · Local Preview
                  </p>
                )}
              </div>
              <Button
                variant="danger"
                size="sm"
                onClick={onRemove}
                leftIcon={<Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />}
              >
                Remove
              </Button>
            </div>
          </div>
        ) : (
          <label
            className={`flex aspect-[4/3] flex-col items-center justify-center border border-dashed px-6 text-center transition-colors ${
              consented
                ? "cursor-pointer border-rose/60 bg-rose-veil/35 hover:border-burgundy"
                : "cursor-not-allowed border-sand bg-champagne-soft/35 opacity-65"
            }`}
          >
            <Upload className="h-6 w-6 text-burgundy" strokeWidth={1.4} />
            <span className="mt-3 font-display text-2xl font-medium text-espresso">
              {consented ? "Select Image" : "Confirm consent to upload"}
            </span>
            <span className="mt-1 text-xs text-umber">
              JPG, PNG, or WEBP · max 10 MB · Stored locally only
            </span>
            <input
              type="file"
              accept="image/*"
              disabled={!consented}
              onChange={handleFile}
              className="sr-only"
            />
          </label>
        )}
      </div>
    </div>
  );
}
