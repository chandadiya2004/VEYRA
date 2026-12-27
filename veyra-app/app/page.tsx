import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Sparkles } from "lucide-react";
import { MarketingHeader, MarketingFooter } from "@/components/layout";
import { Badge, buttonClasses } from "@/components/shared";

const ALL_18_MODULES = [
  { num: "01", title: "AI Skin Intelligence", href: "/skin-intelligence", desc: "Preliminary cosmetic observations & calm routines." },
  { num: "02", title: "Professional Artist Marketplace", href: "/artists", desc: "Verified makeup artists, portfolios & bookings." },
  { num: "03", title: "AI Personal Makeup Artist", href: "/beauty-assistant", desc: "Guided step-by-step makeup coaching." },
  { num: "04", title: "Smart Makeup Inventory", href: "/inventory", desc: "Catalog every product you already own." },
  { num: "05", title: "Personal Beauty Intelligence", href: "/beauty-intelligence", desc: "Connected beauty graph of your preferences." },
  { num: "06", title: "Beauty Planning & Lifestyle", href: "/beauty-planner", desc: "Monthly, weekly & daily routine calendar." },
  { num: "07", title: "AI Makeup Memory", href: "/makeup-memory", desc: "User-approved looks, shades & feedback timeline." },
  { num: "08", title: "Occasion-Aware Planner", href: "/occasion-planner", desc: "Wedding, party, office & festival prep timelines." },
  { num: "09", title: "Technique Evaluator", href: "/technique-evaluator", desc: "Actionable blending & placement feedback." },
  { num: "10", title: "Shade Intelligence Engine", href: "/shade-intelligence", desc: "Undertone finder & cross-brand swatch comparisons." },
  { num: "11", title: "Expiry & Safety Intelligence", href: "/product-safety", desc: "PAO, expiry alerts & honest status indicators." },
  { num: "12", title: "AI Beauty Budget Optimizer", href: "/budget-optimizer", desc: "Track spend, essential gaps & smart swaps." },
  { num: "13", title: "Climate-Adaptive Beauty", href: "/climate-intelligence", desc: "Humidity, heat, cold & monsoon adjustments." },
  { num: "14", title: "Compatibility Checker", href: "/compatibility-checker", desc: "Layering order & formulation notes." },
  { num: "15", title: "Emergency Makeup Assistant", href: "/emergency-assistant", desc: "5-to-20 minute quick looks from your kit." },
  { num: "16", title: "AI Travel Beauty Kit", href: "/travel-kit", desc: "Weather-aware packing list from owned items." },
  { num: "17", title: "Multilingual Voice Assistant", href: "/voice-assistant", desc: "English, Hindi & Bengali hands-free preview." },
  { num: "18", title: "Artist–AI Bridge", href: "/artist-ai-bridge", desc: "Shareable makeup briefs for pro collaboration." },
];

const PLANS = [
  {
    name: "VEYRA Free",
    price: "₹0",
    period: "forever",
    highlight: false,
    items: ["Basic beauty profile", "Core inventory tracking", "Artist discovery", "Basic expiry reminders"],
  },
  {
    name: "VEYRA Plus",
    price: "₹199",
    period: "/ month (proposed)",
    highlight: true,
    items: ["AI Makeup Memory & tutorials", "Shade & Climate Intelligence", "Budget Optimizer & Compatibility", "Voice assistant (EN / HI / BN)"],
  },
  {
    name: "VEYRA Elite",
    price: "₹499",
    period: "/ month (proposed)",
    highlight: false,
    items: ["Everything in Plus", "Technique Evaluator", "Personal Beauty Graph", "Advanced Artist–AI Bridge"],
  },
];

const TESTIMONIALS = [
  {
    quote: "I realized I already owned everything I needed for a reception look. VEYRA saved me from buying three duplicate products.",
    author: "Sample User Story — Riya S.",
    role: "Everyday Beauty Enthusiast, Mumbai",
  },
  {
    quote: "The fragrance-free sensitivity alerts and expiry tracker finally brought calm to my skincare shelf.",
    author: "Sample User Story — Anindita D.",
    role: "Makeup Beginner, Kolkata",
  },
  {
    quote: "Receiving a structured client makeup brief with skin type, allergies, and outfit color makes bridal trials effortless.",
    author: "Sample Artist Story — Meera K.",
    role: "Bridal Makeup Artist",
  },
];

const FAQS = [
  {
    q: "Does VEYRA force me to buy new products?",
    a: "Never. VEYRA's core promise is inventory-first intelligence: we always look inside your existing kit before suggesting any optional additions.",
  },
  {
    q: "Is AI Skin Intelligence a medical diagnosis?",
    a: "No. Skin insights are strictly preliminary cosmetic and educational observations — never medical diagnosis or treatment.",
  },
  {
    q: "Are facial photos required?",
    a: "No. Every photo upload is completely optional, requires explicit consent, and can be deleted immediately at any time.",
  },
  {
    q: "Which languages does VEYRA support?",
    a: "VEYRA is India-first, designed around English, Hindi, and Bengali.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      <MarketingHeader tone="dark" />

      <main>
        {/* HERO */}
        <section className="relative min-h-[100svh] overflow-hidden bg-plum-deep text-ivory">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_76%_35%,rgba(197,143,145,0.22),transparent_55%)]"
            aria-hidden="true"
          />

          <div className="relative mx-auto grid min-h-[100svh] max-w-[1380px] items-center gap-12 px-6 pt-28 pb-16 sm:px-10 lg:grid-cols-12 lg:px-12">
            <div className="relative z-10 lg:col-span-6">
              <p className="label-caps mb-6 flex items-center gap-3 text-rose-light animate-fade-up">
                <span className="h-px w-8 bg-rose-light/70" />
                Your Beauty. Your Intelligence. Your Way.
              </p>

              <h1 className="animate-fade-up animate-delay-100 font-display text-[clamp(3.3rem,6.8vw,5.9rem)] font-light leading-[0.96] text-ivory">
                Beauty Intelligence,{" "}
                <span className="italic font-normal text-rose-light">
                  Designed Around You.
                </span>
              </h1>

              <p className="animate-fade-up animate-delay-200 mt-7 max-w-lg text-[15px] leading-[1.8] text-champagne/85">
                VEYRA unites skincare intelligence, guided makeup coaching,
                inventory-first recommendations, shade exploration, occasion
                planning, and verified makeup artists inside one serene,
                India-first ecosystem.
              </p>

              <div className="animate-fade-up animate-delay-300 mt-9 flex flex-wrap gap-4">
                <Link href="/dashboard" className={buttonClasses({ variant: "ivory", size: "lg" })}>
                  Explore VEYRA
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/#modules" className={buttonClasses({ variant: "outlineLight", size: "lg" })}>
                  Discover Features
                </Link>
              </div>

              <div className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-ivory/15 pt-6">
                <div>
                  <p className="font-display text-3xl text-ivory">18</p>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-champagne/65">Connected Modules</p>
                </div>
                <div>
                  <p className="font-display text-3xl text-ivory">3</p>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-champagne/65">EN · HI · BN</p>
                </div>
                <div>
                  <p className="font-display text-3xl text-ivory">100%</p>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-champagne/65">Consent-First</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-[500px] lg:ml-auto lg:mr-0">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-rose-light/25 shadow-2xl">
                  <Image
                    src="/images/hero-editorial.jpg"
                    alt="Editorial beauty portrait representing VEYRA inclusivity and warmth"
                    fill
                    priority
                    sizes="(max-width: 1024px) 92vw, 42vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INVENTORY-FIRST PROMISE */}
        <section id="about" className="scroll-mt-20 border-b border-champagne bg-ivory py-24 sm:py-28">
          <div className="mx-auto grid max-w-[1380px] gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:items-center lg:px-12">
            <div className="lg:col-span-5">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-blush">
                <Image
                  src="/images/skincare-ritual.jpg"
                  alt="Minimalist serum bottle and ceramic cream jar"
                  fill
                  sizes="(max-width: 1024px) 92vw, 38vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <Badge variant="rose" size="md">Inventory-First Philosophy</Badge>
              <h2 className="mt-5 font-display text-4xl font-light leading-[1.08] text-plum sm:text-5xl">
                Look within your kit{" "}
                <span className="italic font-normal text-rose-hover">before buying anything new.</span>
              </h2>
              <p className="mt-5 text-[15px] leading-[1.85] text-charcoal/85">
                Unlike shopping apps built to sell more bottles, VEYRA learns
                what already sits on your vanity, highlights versatile
                multi-use pairings, flags approaching expiries, and only
                suggests purchases when a genuine essential gap exists.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/onboarding" className={buttonClasses({ variant: "primary", size: "md" })}>
                  Start Guided Onboarding
                </Link>
                <Link href="/inventory" className={buttonClasses({ variant: "outline", size: "md" })}>
                  Preview Smart Inventory
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* OVERVIEW OF ALL 18 MODULES */}
        <section id="modules" className="scroll-mt-20 bg-alabaster py-24 sm:py-28">
          <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-12">
            <div className="flex flex-col justify-between gap-5 border-b border-champagne pb-10 lg:flex-row lg:items-end">
              <div>
                <p className="label-caps text-mauve">One Connected Ecosystem</p>
                <h2 className="mt-3 font-display text-4xl font-light text-plum sm:text-5xl">
                  Explore all 18 VEYRA modules.
                </h2>
              </div>
              <p className="max-w-md text-sm text-umber">
                Every module has its own dedicated workspace and links together
                through your user-approved Personal Beauty Intelligence graph.
              </p>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ALL_18_MODULES.map((mod) => (
                <Link
                  key={mod.num}
                  href={mod.href}
                  className="group flex flex-col justify-between rounded-xl border border-champagne bg-ivory p-6 transition-all hover:border-rose hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-xl text-rose">{mod.num}</span>
                      <ArrowUpRight className="h-4 w-4 text-umber transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-plum" />
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-medium text-plum">
                      {mod.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-umber">
                      {mod.desc}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* AI ASSISTANT + MARKETPLACE SHOWCASE */}
        <section className="bg-blush/55 py-24 sm:py-28">
          <div className="mx-auto grid max-w-[1380px] gap-12 px-6 sm:px-10 lg:grid-cols-2 lg:px-12">
            <div className="rounded-2xl bg-plum p-9 text-ivory sm:p-11">
              <p className="label-caps flex items-center gap-2 text-rose-light">
                <Sparkles className="h-3.5 w-3.5" /> AI Beauty Assistant
              </p>
              <h3 className="mt-4 font-display text-4xl font-light text-ivory">
                Guided tutorials in English, Hindi &amp; Bengali.
              </h3>
              <p className="mt-4 text-sm leading-[1.8] text-champagne/80">
                Choose your occasion, skill level, and available minutes — then
                step through pauseable, inventory-first instructions tailored to
                what you already own.
              </p>
              <Link href="/beauty-assistant" className={`${buttonClasses({ variant: "ivory", size: "md" })} mt-8`}>
                Open AI Makeup Artist
              </Link>
            </div>

            <div className="overflow-hidden rounded-2xl border border-champagne bg-alabaster">
              <div className="relative aspect-[16/9]">
                <Image
                  src="/images/styling-portrait.jpg"
                  alt="Professional bridal and editorial makeup artist showcase"
                  fill
                  sizes="(max-width: 1024px) 92vw, 45vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="p-8">
                <p className="label-caps text-mauve">Artist Marketplace &amp; Bridge</p>
                <h3 className="mt-2 font-display text-3xl font-medium text-plum">
                  Book verified pros with an AI-prepared brief.
                </h3>
                <Link href="/artists" className="mt-5 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-plum hover:text-rose-hover">
                  Discover Makeup Artists <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* PRICING PREVIEW */}
        <section className="bg-ivory py-24 sm:py-28">
          <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-12">
            <div className="text-center max-w-xl mx-auto">
              <p className="label-caps text-mauve">Proposed Plans</p>
              <h2 className="mt-3 font-display text-4xl font-light text-plum sm:text-5xl">
                Transparent pricing for every journey.
              </h2>
              <p className="mt-3 text-xs text-umber">
                Sample proposed pricing shown for prototype demonstration — not a live payment offer.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {PLANS.map((plan) => (
                <div
                  key={plan.name}
                  className={`flex flex-col justify-between rounded-2xl border p-8 ${
                    plan.highlight
                      ? "border-plum bg-plum text-ivory shadow-xl"
                      : "border-champagne bg-alabaster text-charcoal"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className={`font-display text-3xl font-medium ${plan.highlight ? "text-ivory" : "text-plum"}`}>
                        {plan.name}
                      </h3>
                      {plan.highlight && <Badge variant="rose">Recommended</Badge>}
                    </div>
                    <p className="mt-4">
                      <span className="font-display text-5xl font-light">{plan.price}</span>
                      <span className={`ml-2 text-xs ${plan.highlight ? "text-champagne/75" : "text-umber"}`}>
                        {plan.period}
                      </span>
                    </p>
                    <ul className="mt-6 space-y-3 border-t border-current/15 pt-5 text-sm">
                      {plan.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check className={`mt-0.5 h-4 w-4 shrink-0 ${plan.highlight ? "text-rose-light" : "text-plum"}`} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href="/pricing"
                    className={`${buttonClasses({ variant: plan.highlight ? "ivory" : "outline", fullWidth: true })} mt-8`}
                  >
                    Compare Plans
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS (clearly labeled sample) */}
        <section className="border-t border-champagne bg-champagne-soft/50 py-20">
          <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-12">
            <p className="label-caps text-center text-mauve">
              Sample Stories · Prototype Preview Content
            </p>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {TESTIMONIALS.map((t) => (
                <blockquote key={t.author} className="rounded-xl border border-champagne bg-alabaster p-7">
                  <p className="font-display text-2xl italic leading-snug text-plum">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <footer className="mt-5 text-xs">
                    <p className="font-medium text-charcoal">{t.author}</p>
                    <p className="text-umber">{t.role}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-ivory py-24">
          <div className="mx-auto max-w-3xl px-6 sm:px-10">
            <h2 className="text-center font-display text-4xl font-light text-plum">
              Frequently Asked Questions
            </h2>
            <div className="mt-10 divide-y divide-champagne border-y border-champagne">
              {FAQS.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between font-display text-2xl font-medium text-plum">
                    {f.q}
                    <span className="text-rose transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-umber">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <MarketingFooter />
    </div>
  );
}
