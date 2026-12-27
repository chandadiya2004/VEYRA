# VEYRA — AI-Powered Personal Beauty Ecosystem (Frontend)

A luxury, responsive Next.js + React + TypeScript frontend for **VEYRA**, designed as a frontend-first prototype ready to integrate with a separate **Python FastAPI** backend and AI services.

> **Core principle:** Always prioritize products the user already owns before recommending new purchases.

## Tech Stack

- **Next.js 16** (App Router, Turbopack, Cache Components)
- **React 19** & **TypeScript** (`strict: true`)
- **Tailwind CSS v4**
- **Lucide React** icons
- **Recharts** dashboard & budget charts
- **React Hook Form** + **Zod** validation
- **Framer Motion** subtle transitions
- **Google Fonts:** `Cormorant Garamond` & `DM Sans`

## Getting Started

```bash
cd veyra-app
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Environment Configuration

Copy `.env.example` to `.env.local` when connecting your Python FastAPI server:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

When `NEXT_PUBLIC_API_URL` is unset, services automatically fall back to clearly labeled sample/preview data in `data/mock-data.ts`.

## Verification Commands

```bash
npx tsc --noEmit   # Type check
npm run lint       # ESLint check
npm run build      # Production build & prerender check
```

## Module Map (18 Modules + Supporting Pages)

| Route | Module |
| --- | --- |
| `/` | Editorial Landing Page |
| `/login`, `/signup` | Authentication UI (preview only) |
| `/dashboard` | Personalized Dashboard & Recharts Overview |
| `/skin-intelligence` | Module 1: AI Skin Intelligence (consent-gated upload, non-medical notice) |
| `/artists` | Module 2: Professional Artist Marketplace & Booking UI |
| `/beauty-assistant` | Module 3: AI Personal Makeup Artist (inventory-first chat) |
| `/inventory` | Module 4: Smart Makeup Inventory & Shopping (RHF + Zod) |
| `/recommendations` | Module 5: Personal Beauty Intelligence |
| `/planner` | Modules 6 & 8: Beauty Planning & Occasion-Aware Planner |
| `/makeup-memory` | Module 7: AI Makeup Memory |
| `/technique-evaluator` | Module 9: AI Makeup Technique Evaluator |
| `/shade-intelligence` | Module 10: Shade Intelligence Engine |
| `/product-safety` | Module 11: Makeup Expiry & Safety Intelligence |
| `/budget-optimizer` | Module 12: AI Beauty Budget Optimizer (live-updating charts) |
| `/climate-intelligence` | Module 13: Climate-Adaptive Beauty Intelligence |
| `/compatibility` | Module 14: Makeup Compatibility Checker |
| `/emergency-assistant` | Module 15: Emergency Makeup Assistant |
| `/travel-kit` | Module 16: AI Travel Beauty Kit & Packing Checklist |
| `/voice-assistant` | Module 17: Multilingual Voice Assistant (EN / HI / BN + text fallback) |
| `/artist-bridge` | Module 18: Professional Artist–AI Bridge |
| `/settings` | Privacy, Facial Photo Consent & API Status |

Existing routes (`/products`, `/assistant`, `/profile`, `/styling`, `/history`) are also preserved.

## Project Structure

```text
veyra-app/
├── app/            # All App Router routes (28 pages total)
├── components/
│   ├── dashboard/  # Recharts dashboard analytics
│   ├── layout/     # Collapsible ecosystem sidebar, top bar, marketing header/footer
│   ├── shared/     # Core luxury design system primitives
│   └── ui/         # shadcn-style wrappers (PageMotion, StatCard, ConsentUploadBox)
├── services/       # FastAPI-ready API layer (api, auth, inventory, ai)
├── data/           # Clearly labeled sample/preview dataset
├── types/          # Shared TypeScript interfaces and API contracts
├── lib/            # Utils (clsx + tailwind-merge, expiry helpers, API client)
└── public/images/  # Editorial beauty studio photography
```

## Privacy & Safety

- Explicit user consent is required before selecting facial images for preview analysis.
- Uploaded images remain locally in the browser during preview mode and can be removed immediately.
- Cosmetic insights are never presented as medical diagnosis.
- No automatic purchasing occurs — shopping actions always require explicit user confirmation.
