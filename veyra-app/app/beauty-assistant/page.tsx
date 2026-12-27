"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Loader2, PackageCheck, RotateCcw, Send, Sparkles } from "lucide-react";
import { AppShell } from "@/components/layout";
import {
  Badge,
  Button,
  EmptyState,
  SampleDataBanner,
} from "@/components/shared";
import { PageMotion } from "@/components/ui";
import {
  SAMPLE_CHAT_MESSAGES,
  SAMPLE_PRODUCTS,
  SUGGESTED_ASSISTANT_QUESTIONS,
} from "@/data/mock-data";
import type { ChatMessage } from "@/types";

export default function BeautyAssistantPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(SAMPLE_CHAT_MESSAGES);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const seqRef = useRef(0);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    seqRef.current += 1;
    const userMsg: ChatMessage = {
      id: `usr-${seqRef.current}`,
      role: "user",
      content: trimmed,
      createdAt: "2026-12-27T12:00:00Z",
      status: "sent",
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    setTimeout(() => {
      seqRef.current += 1;
      const lower = trimmed.toLowerCase();
      const isWedding = lower.includes("wedding") || lower.includes("event");
      const reply: ChatMessage = {
        id: `ast-${seqRef.current}`,
        role: "assistant",
        content: isWedding
          ? "Preview suggestion (not live AI): For a wedding, we start with products already in your inventory before suggesting anything new."
          : "Preview suggestion (not live AI): Connect NEXT_PUBLIC_API_URL to enable live FastAPI + AI responses. Here is an example inventory-first plan:",
        createdAt: "2026-12-27T12:00:01Z",
        status: "sent",
        isSample: true,
        referencedProductIds: ["prod-03", "prod-06", "prod-07", "prod-10"],
        steps: isWedding
          ? [
              "Hydrate with Weightless Cloud Gel Cream 15 minutes before base prep.",
              "Press Luminous Skin Tint — 04 Sand in thin buildable layers.",
              "Drape Soft Velvet Blush — Dusty Rose across cheekbones and crease.",
              "Set strictly T-zone with Translucent Blur Setting Powder for candlelight wear.",
            ]
          : [
              "Cleanse gently and follow with Niacinamide 5% Balancing Serum.",
              "Apply Mineral Velvet SPF 50 as your daytime canvas.",
              "Add Soft Velvet Blush — Dusty Rose for fresh monochrome warmth.",
            ],
      };
      setMessages((prev) => [...prev, reply]);
      setLoading(false);
    }, 550);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <AppShell
      eyebrow="Module 03 · Inventory-First Stylist"
      title="AI Beauty Assistant"
      actions={
        <Button
          variant="outline"
          size="sm"
          onClick={() => setMessages([])}
          leftIcon={<RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />}
        >
          New Thread
        </Button>
      }
    >
      <PageMotion className="space-y-6 pb-8">
        <SampleDataBanner message="Preview consultation: Live AI responses will connect via Python FastAPI. Suggestions prioritize products you already own." />

        <div className="grid gap-7 lg:grid-cols-12">
          <aside className="space-y-5 lg:col-span-4">
            <div className="bg-espresso p-6 text-ivory">
              <p className="label-caps flex items-center gap-2 text-rose-light">
                <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
                Suggested Prompts
              </p>
              <div className="mt-5 space-y-2.5">
                {SUGGESTED_ASSISTANT_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    disabled={loading}
                    onClick={() => sendMessage(q)}
                    className="w-full border border-ivory/15 bg-ivory/5 px-4 py-3 text-left text-xs leading-relaxed text-champagne/90 hover:border-rose-light/60 hover:bg-burgundy/65 hover:text-ivory cursor-pointer transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            <div className="border border-champagne bg-alabaster p-5">
              <p className="label-caps flex items-center gap-2 text-burgundy">
                <PackageCheck className="h-3.5 w-3.5" strokeWidth={1.5} />
                Prioritizing Your Shelf
              </p>
              <ul className="mt-3 space-y-2 text-xs text-charcoal">
                {SAMPLE_PRODUCTS.slice(0, 4).map((p) => (
                  <li key={p.id} className="flex justify-between gap-2">
                    <span className="truncate">{p.name}</span>
                    <span className="text-umber shrink-0">{p.brand}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <section className="flex min-h-[560px] flex-col border border-champagne bg-alabaster lg:col-span-8">
            <div className="flex-1 space-y-6 overflow-y-auto p-6">
              {messages.length === 0 ? (
                <div className="flex h-full items-center justify-center">
                  <EmptyState
                    title="Start a makeup consultation"
                    description="Ask for daily looks, occasion prep, or step-by-step guidance using your existing products."
                  />
                </div>
              ) : (
                messages.map((m) => {
                  const isUser = m.role === "user";
                  const referenced = m.referencedProductIds
                    ? SAMPLE_PRODUCTS.filter((p) =>
                        m.referencedProductIds?.includes(p.id),
                      )
                    : [];

                  return (
                    <div
                      key={m.id}
                      className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
                    >
                      <span className="mb-1 text-[10px] uppercase tracking-[0.18em] text-umber">
                        {isUser ? "You" : "VEYRA · Preview"}
                      </span>
                      <div
                        className={`max-w-[90%] p-5 text-sm leading-relaxed ${
                          isUser
                            ? "bg-espresso text-ivory border-r-2 border-burgundy"
                            : "bg-champagne-soft/75 text-charcoal border-l-2 border-rose"
                        }`}
                      >
                        <p className="whitespace-pre-line">{m.content}</p>

                        {m.steps && (
                          <ol className="mt-4 space-y-2 border-t border-sand/80 pt-3 text-xs">
                            {m.steps.map((step, idx) => (
                              <li key={step} className="flex gap-2.5">
                                <span className="font-display text-sm text-burgundy">
                                  0{idx + 1}
                                </span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ol>
                        )}

                        {referenced.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-1.5 border-t border-sand/80 pt-3">
                            {referenced.map((p) => (
                              <Badge key={p.id} variant="rose">
                                Owned: {p.brand}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })
              )}

              {loading && (
                <div className="inline-flex items-center gap-2.5 bg-rose-veil px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-burgundy">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Composing preview guide…
                </div>
              )}
              <div ref={endRef} />
            </div>

            <form
              onSubmit={handleSubmit}
              className="border-t border-champagne bg-ivory p-4"
            >
              <div className="flex items-end gap-3">
                <textarea
                  rows={2}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      sendMessage(input);
                    }
                  }}
                  placeholder="Ask e.g. 'Suggest a daily makeup look'…"
                  className="flex-1 resize-none border border-sand bg-alabaster px-4 py-2.5 text-sm text-espresso focus:border-burgundy focus:outline-none"
                />
                <Button
                  type="submit"
                  variant="burgundy"
                  size="lg"
                  disabled={!input.trim() || loading}
                >
                  <Send className="h-4 w-4" strokeWidth={1.5} />
                  Send
                </Button>
              </div>
            </form>
          </section>
        </div>
      </PageMotion>
    </AppShell>
  );
}
