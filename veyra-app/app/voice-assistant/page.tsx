"use client";

import { useState, type FormEvent } from "react";
import { Globe2, Mic, MicOff, Send, Volume2 } from "lucide-react";
import { AppShell } from "@/components/layout";
import { Badge, Button, SampleDataBanner } from "@/components/shared";
import { PageMotion } from "@/components/ui";
import type { SupportedLanguage } from "@/types";

const LANG_PACK: Record<
  SupportedLanguage,
  {
    name: string;
    samplePrompt: string;
    sampleReply: string;
    placeholder: string;
  }
> = {
  en: {
    name: "English",
    samplePrompt: "What simple routine works for humid weather today?",
    sampleReply:
      "Preview reply (English): Cleanse gently, apply niacinamide serum, lock in moisture with your gel cream, and finish with mineral SPF 50.",
    placeholder: "Type fallback message in English…",
  },
  hi: {
    name: "हिन्दी (Hindi)",
    samplePrompt: "आज की उमस में मुझे कौन सा सिंपल मेकअप लुक करना चाहिए?",
    sampleReply:
      "प्रीव्यू उत्तर (Hindi): हल्के जेल मॉइश्चराइज़र और SPF 50 के बाद डस्टी रोज़ क्रीम ब्लश लगाएँ। टी-ज़ोन पर थोड़ा सेटिंग पाउडर रखें ताकि मेकअप टिका रहे।",
    placeholder: "हिन्दी में संदेश लिखें (टेक्स्ट फ़ॉलबैक)…",
  },
  bn: {
    name: "বাংলা (Bengali)",
    samplePrompt: "আজকের আর্দ্র আবহাওয়ার জন্য কোন হালকা মেকআপ ভালো হবে?",
    sampleReply:
      "প্রিভিউ উত্তর (Bengali): হালকা জেল ময়েশ্চারাইজার ও SPF 50-এর পরে লুমিনাস স্কিন টিন্ট ও ডাস্টি রোজ ব্লাশ ব্যবহার করুন। টি-জোনে সামান্য সেটিং পাউডার দিন।",
    placeholder: "বাংলায় বার্তা লিখুন (টেক্সট ফলব্যাক)…",
  },
};

export default function VoiceAssistantPage() {
  const [lang, setLang] = useState<SupportedLanguage>("en");
  const [mode, setMode] = useState<"idle" | "listening" | "speaking">("idle");
  const [transcript, setTranscript] = useState(LANG_PACK.en.samplePrompt);
  const [response, setResponse] = useState(LANG_PACK.en.sampleReply);
  const [fallbackText, setFallbackText] = useState("");

  const selectLanguage = (next: SupportedLanguage) => {
    setLang(next);
    setMode("idle");
    setTranscript(LANG_PACK[next].samplePrompt);
    setResponse(LANG_PACK[next].sampleReply);
  };

  const toggleMic = () => {
    if (mode === "listening") {
      setMode("speaking");
      setTranscript(LANG_PACK[lang].samplePrompt);
      setResponse(LANG_PACK[lang].sampleReply);
      setTimeout(() => setMode("idle"), 1600);
    } else {
      setMode("listening");
      setTranscript("Listening (simulated preview — connect FastAPI STT for live voice)…");
    }
  };

  const submitFallback = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!fallbackText.trim()) return;
    setTranscript(fallbackText.trim());
    setMode("speaking");
    setResponse(LANG_PACK[lang].sampleReply);
    setFallbackText("");
    setTimeout(() => setMode("idle"), 1200);
  };

  return (
    <AppShell
      eyebrow="Module 17 · Multilingual Voice Studio"
      title="Voice Beauty Assistant"
    >
      <PageMotion className="space-y-8 pb-10">
        <SampleDataBanner message="Voice preview mode: Speech-to-text and live synthesis will connect via Python FastAPI. A text fallback is always available below." />

        {/* Language Selector */}
        <div className="flex flex-wrap items-center gap-3 border border-champagne bg-alabaster p-5">
          <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-burgundy mr-2">
            <Globe2 className="h-4 w-4" strokeWidth={1.5} />
            Language
          </span>
          {(["en", "hi", "bn"] as SupportedLanguage[]).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => selectLanguage(code)}
              className="cursor-pointer"
            >
              <Badge size="md" variant={lang === code ? "burgundy" : "outline"}>
                {LANG_PACK[code].name}
              </Badge>
            </button>
          ))}
        </div>

        {/* Central Voice Interface */}
        <section className="flex flex-col items-center bg-espresso px-6 py-14 text-center text-ivory sm:px-12">
          <button
            type="button"
            onClick={toggleMic}
            className={`relative flex h-24 w-24 items-center justify-center rounded-full border transition-all duration-300 cursor-pointer ${
              mode === "listening"
                ? "border-rose-light bg-burgundy scale-105 shadow-[0_0_0_14px_rgba(183,131,120,0.2)]"
                : mode === "speaking"
                  ? "border-rose-light bg-rose/80 text-espresso"
                  : "border-ivory/30 bg-ivory/10 text-ivory hover:border-rose-light hover:bg-burgundy"
            }`}
            aria-label={mode === "listening" ? "Stop listening" : "Start voice interaction"}
          >
            {mode === "listening" ? (
              <MicOff className="h-8 w-8" strokeWidth={1.5} />
            ) : mode === "speaking" ? (
              <Volume2 className="h-8 w-8" strokeWidth={1.5} />
            ) : (
              <Mic className="h-8 w-8" strokeWidth={1.5} />
            )}
          </button>

          <p className="label-caps mt-6 text-rose-light">
            {mode === "listening"
              ? "Listening… click again to finish"
              : mode === "speaking"
                ? "Speaking response (preview)"
                : `Ready · ${LANG_PACK[lang].name}`}
          </p>

          <div className="mt-8 w-full max-w-2xl space-y-4 text-left">
            <div className="border-r-2 border-rose-light bg-ivory/8 p-4 text-sm text-ivory">
              <p className="text-[10px] uppercase tracking-[0.16em] text-champagne/60 mb-1">
                Transcript
              </p>
              <p>{transcript}</p>
            </div>
            <div className="border-l-2 border-rose-light bg-burgundy/65 p-4 text-sm text-champagne/95">
              <p className="text-[10px] uppercase tracking-[0.16em] text-rose-light mb-1">
                VEYRA Response (Sample)
              </p>
              <p>{response}</p>
            </div>
          </div>

          {/* Text Fallback */}
          <form
            onSubmit={submitFallback}
            className="mt-8 flex w-full max-w-2xl items-center gap-3"
          >
            <input
              type="text"
              value={fallbackText}
              onChange={(e) => setFallbackText(e.target.value)}
              placeholder={LANG_PACK[lang].placeholder}
              aria-label="Text fallback input"
              className="h-11 flex-1 border border-ivory/25 bg-ivory/10 px-4 text-sm text-ivory placeholder:text-champagne/50 focus:border-rose-light focus:outline-none"
            />
            <Button type="submit" variant="ivory" size="md">
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </section>
      </PageMotion>
    </AppShell>
  );
}
