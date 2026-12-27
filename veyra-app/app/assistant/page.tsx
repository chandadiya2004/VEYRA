"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  Loader2,
  RotateCcw,
  Send,
  Sparkles,
} from "lucide-react";
import { AppShell } from "@/components/layout";
import {
  Button,
  EmptyState,
  SampleDataBanner,
} from "@/components/shared";
import {
  SAMPLE_CHAT_MESSAGES,
  SUGGESTED_ASSISTANT_QUESTIONS,
} from "@/lib/mock";
import { API_CONFIG } from "@/lib/api";
import type { ChatMessage } from "@/types";

export default function AssistantPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(SAMPLE_CHAT_MESSAGES);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);
  const messageSeqRef = useRef(0);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    setErrorBanner(null);
    messageSeqRef.current += 1;
    const userMessageId = `user-${messageSeqRef.current}`;
    const userMessage: ChatMessage = {
      id: userMessageId,
      role: "user",
      content: trimmed,
      createdAt: "2026-12-27T12:00:00Z",
      status: "sent",
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    // Clearly labeled frontend-only preview state; never pretends to be Gemini output.
    setTimeout(() => {
      if (API_CONFIG.isConfigured) {
        setIsLoading(false);
        setErrorBanner(
          "An API URL is configured, but live assistant streaming will be wired once the Python FastAPI endpoint is deployed.",
        );
        return;
      }

      messageSeqRef.current += 1;
      const previewNotice: ChatMessage = {
        id: `preview-${messageSeqRef.current}`,
        role: "assistant",
        content:
          "Backend connection pending — No live AI response was generated for this message.\n\nOnce the Python FastAPI service and Gemini integration are connected via NEXT_PUBLIC_API_URL, VEYRA will reply here using your saved profile, allergies, budget, and vanity shelf.",
        createdAt: "2026-12-27T12:00:01Z",
        status: "sent",
        isSample: true,
      };
      setMessages((prev) => [...prev, previewNotice]);
      setIsLoading(false);
    }, 650);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendMessage(inputValue);
  };

  return (
    <AppShell
      eyebrow="Private Consultation"
      title="AI Beauty Assistant"
      actions={
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setMessages([]);
            setErrorBanner(null);
          }}
          leftIcon={<RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />}
        >
          Clear Thread
        </Button>
      }
    >
      <div className="space-y-6 pb-8">
        <SampleDataBanner message="Integration ready: Gemini and Python FastAPI are not connected yet. Responses shown below are clearly marked preview placeholders, not real AI recommendations." />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Editorial Prompt Rail */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="bg-espresso p-7 text-ivory">
              <p className="label-caps flex items-center gap-2.5 text-rose-light">
                <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
                Suggested Prompts
              </p>
              <p className="mt-3 text-xs leading-relaxed text-champagne/70">
                Select a conversation starter to preview the atelier chat
                experience.
              </p>
              <div className="mt-6 space-y-2.5">
                {SUGGESTED_ASSISTANT_QUESTIONS.map((question) => (
                  <button
                    key={question}
                    type="button"
                    disabled={isLoading}
                    onClick={() => sendMessage(question)}
                    className="w-full border border-ivory/15 bg-ivory/5 px-4 py-3.5 text-left text-xs leading-relaxed text-champagne/90 transition-colors hover:border-rose-light/60 hover:bg-burgundy/60 hover:text-ivory disabled:opacity-50 cursor-pointer"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-l-2 border-champagne pl-5 py-1">
              <p className="label-caps text-burgundy">Active Context</p>
              <dl className="mt-3 space-y-2 text-xs text-umber">
                <div className="flex justify-between gap-2">
                  <dt>Skin Profile</dt>
                  <dd className="text-espresso">Combination</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt>Hair Texture</dt>
                  <dd className="text-espresso">Wavy</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt>Avoid</dt>
                  <dd className="text-espresso">Added fragrance</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt>Backend Status</dt>
                  <dd className="text-burgundy">
                    {API_CONFIG.isConfigured ? "URL Set" : "Preview Mode"}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>

          {/* Main Conversation Studio */}
          <section className="flex min-h-[580px] flex-col border border-champagne bg-alabaster lg:col-span-8">
            <div className="flex items-center justify-between border-b border-champagne bg-champagne-soft/45 px-6 py-4">
              <div>
                <p className="font-display text-2xl font-medium text-espresso">
                  Atelier Session
                </p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-umber">
                  FastAPI Contract · /api/v1/assistant/chat
                </p>
              </div>
              <span className="border border-rose-light/60 bg-rose-veil px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-burgundy">
                Preview UI
              </span>
            </div>

            {/* Thread Area */}
            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-7 sm:px-8">
              {messages.length === 0 ? (
                <div className="flex h-full items-center justify-center py-8">
                  <EmptyState
                    title="Begin a consultation"
                    description="Type a beauty, skincare, or styling question below — or choose a suggested prompt from the left panel."
                  />
                </div>
              ) : (
                messages.map((message) => {
                  const isUser = message.role === "user";
                  return (
                    <div
                      key={message.id}
                      className={`flex flex-col ${
                        isUser ? "items-end" : "items-start"
                      }`}
                    >
                      <span className="mb-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-umber">
                        {isUser ? "You" : "VEYRA · Preview"}
                      </span>
                      <div
                        className={`max-w-[88%] whitespace-pre-line px-5 py-4 text-sm leading-[1.75] ${
                          isUser
                            ? "border-r-2 border-burgundy bg-espresso text-ivory"
                            : "border-l-2 border-rose bg-champagne-soft/75 text-charcoal"
                        }`}
                      >
                        {message.content}
                      </div>
                    </div>
                  );
                })
              )}

              {isLoading && (
                <div
                  role="status"
                  className="flex items-center gap-3 border-l-2 border-rose-light bg-rose-veil/60 px-5 py-3.5 text-xs uppercase tracking-[0.16em] text-burgundy"
                >
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Preparing preview response…
                </div>
              )}

              {errorBanner && (
                <div
                  role="alert"
                  className="flex items-start gap-3 border-l-2 border-crimson bg-crimson-soft/70 px-4 py-3 text-xs leading-relaxed text-crimson"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} />
                  <span>{errorBanner}</span>
                </div>
              )}

              <div ref={endRef} />
            </div>

            {/* Composer */}
            <form
              onSubmit={handleSubmit}
              className="border-t border-champagne bg-ivory p-4 sm:p-5"
            >
              <div className="flex items-end gap-3">
                <label htmlFor="assistant-message" className="sr-only">
                  Ask VEYRA a beauty or styling question
                </label>
                <textarea
                  id="assistant-message"
                  rows={2}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      sendMessage(inputValue);
                    }
                  }}
                  placeholder="Ask about your routine, makeup palette, or shelf pairing…"
                  className="flex-1 resize-none border border-sand bg-alabaster px-4 py-3 text-sm text-espresso placeholder:text-umber/65 focus:border-burgundy focus:outline-none focus:ring-1 focus:ring-burgundy/20"
                />
                <Button
                  type="submit"
                  variant="burgundy"
                  size="lg"
                  disabled={!inputValue.trim() || isLoading}
                  aria-label="Send message"
                >
                  <Send className="h-4 w-4" strokeWidth={1.5} />
                  <span className="hidden sm:inline">Send</span>
                </Button>
              </div>
              <p className="mt-2.5 text-[10px] uppercase tracking-[0.16em] text-umber/80">
                Press Enter to send · Shift + Enter for a new line
              </p>
            </form>
          </section>
        </div>
      </div>
    </AppShell>
  );
}
