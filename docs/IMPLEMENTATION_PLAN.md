# Pagina — Technical Implementation Plan

> Phased engineering roadmap to scale Pagina into a static-first bilingual (`en`/`th`) agency storefront powered by **Next.js 16 (`cacheComponents: true`)** paired with a **Go (`net/http` + `sqlc` + PostgreSQL)** backend for on-site AI tooling and the Client Platform (`/portal`).

### Status Summary (`Phases 1–4 Complete | Parked Ready for Phase 5 & Copy Polish`)
- [x] **Phase 1:** `portfolio_2025` folder architecture, security headers & Next.js `16.4.6` `"use cache"` upgrade (`f888906`)
- [x] **Phase 2:** Static bilingual `en`/`th` `[locale]` routing, server-only dictionaries & Thai typography (`10a20a7`)
- [x] **Phase 3:** Signed `/api/revalidate`, bilingual `sitemap.ts`/`robots.ts`/`llms.txt`, JSON-LD & lazy Turnstile (`ecad996`)
- [x] **Phase 4:** Full agency homepage, `/work/[slug]` deep-dive case studies, `/about`, Comparison Matrix, ROI Calculator & pill-selector brief builder (`cb6b929`)
- [ ] **Copy / Asset Polish:** Finalize domain (`paginaworks.com` / `pagina.works`), swap placeholder LINE/WhatsApp numbers in `en.ts`/`th.ts`, and add case-study media/loop videos (`ProjectLoopVideo`)
- [ ] **Phase 5:** Implement `backend/` Go (`net/http` + `sqlc` + PostgreSQL) AI scope/PDF engine & `/portal` Client Platform

---

## Phase 1: `portfolio_2025` Folder Architecture & Next.js 16 Upgrade `[x] Completed`

1. **Hardened `frontend/next.config.mjs`:** Global security headers (`X-Content-Type-Options`, `X-Frame-Options`, `X-XSS-Protection`, `Strict-Transport-Security`, `Referrer-Policy`, `Cross-Origin-Opener-Policy`, `Permissions-Policy`), `images.remotePatterns`, `cacheComponents: true`, and `partialPrefetching: true`.
2. **Upgraded Stack:** `next@16.4.6` + `react@19.3.0` + `react-dom@19.3.0` + Tailwind CSS v4 (`@theme inline` design tokens).
3. **Modular `frontend/src/` Structure:**
   * `src/lib/{cache,i18n,security,seo,utils}`
   * `src/components/{common,navbar,footer,home,work,services,process,contact}` (`index.tsx`, `components/`, `layouts/`, `types.ts`, `utils/`, `actions.ts`, `schema.ts`, `ProjectLoopVideo`, `WorkSkeleton`).

---

## Phase 2: Static-First Bilingual (`en` / `th`) Routing & Typography `[x] Completed`

1. **Localized Routes (`src/app/(marketing)/[locale]/`):** Static `generateStaticParams()` for `en` and `th` across `/[locale]`, `/work` (+ `loading.tsx`), `/services`, `/process`, and `/contact`, plus edge redirects from `/` and un-prefixed paths to `/en/*`.
2. **Server-Only Dictionaries & Client-Safe Config:** `src/lib/i18n/config.ts`, `src/lib/i18n/dictionaries/{en,th}.ts`, `getDictionary(locale)` using `"use cache"` + `cacheTag()` + `cacheLife("max")`, `buildLocaleAlternates()` (`hreflang`), and `<LocaleSwitcher />`.
3. **Thai Typography:** `IBM_Plex_Sans_Thai` loaded alongside `DM_Sans` + `Roboto` via `next/font/google`, with `:lang(th)` letter-spacing (`0em`), line-height (`1.45`/`1.65`), and weight rules in `globals.css`.

---

## Phase 3: Caching Webhooks, SEO / AI Discovery & Next.js 16 Hygiene `[x] Completed`

1. **Clean Up `next dev` Warnings Spotted During Preview:**
   * Remove auto-generated duplicate `frontend/AGENTS.md` and configure `agentRules: false` in `frontend/next.config.mjs` (keep root `AGENTS.md` as the single source of truth).
   * Add `data-scroll-behavior="smooth"` to `<html>` in `src/app/layout.tsx`.
   * Eliminate `instant-shell-url-data` dev warnings by wrapping `await params` reads in `[locale]` pages inside clean `<Suspense>` boundaries (or synchronous static layout patterns compatible with `partialPrefetching: true`).
2. **On-Demand Revalidation Endpoint (`src/app/api/revalidate/route.ts`):**
   * Signed `POST /api/revalidate` handler validating `REVALIDATION_SECRET` and calling `revalidateTag(tag, "max")` + `revalidatePath()`. **Zero short-TTL polling timers.**
3. **SEO, Structured Data & AI Search Discovery:**
   * `src/app/sitemap.ts`: Bilingual URLs for `en` and `th` routes + case studies with `alternates.languages`.
   * `src/app/robots.ts`: Allow crawlers; disallow `/api/` and `/portal/`.
   * `src/app/llms.txt/route.ts`: Concise machine-readable agency profile (services, THB/USD tiers, stack, Thailand/global coverage, flagship case studies).
   * Embed `ProfessionalService`, `WebSite`, and `CreativeWork` JSON-LD using `src/lib/seo/index.ts`.
4. **Lazy Cloudflare Turnstile Widget (`src/components/contact/components/turnstile.tsx`):**
   * Mount Turnstile lazily on first form focus/interaction (`hasInteracted`) so landing pages load 0 bytes of Turnstile JS.

---

## Phase 4: High-Converting Agency UI, Deep-Dive Case Studies & Interactive Tools `[x] Completed`

Modeled on the studio teardowns in [`docs/STRATEGY_AND_MARKET.md`](./STRATEGY_AND_MARKET.md) (`craate.com`, `significa.co`, `bakkenbaeck.com`, `metalab.com`, `work.co`):

1. **Multi-Section Homepage (`src/components/home/`):**
   * **Hero + Live System Proof:** Pagina wordmark, crisp positioning, CTAs, plus interactive architecture/status card showing real shipped benchmarks.
   * **Flagship Case Studies Bento (`components/featured-work.tsx`):** Visual preview cards linking directly to internal deep-dive case studies (lazy `ProjectLoopVideo` / responsive screenshots).
   * **Who We Build For (`components/industry-wedges.tsx`):** 3 targeted buyer tracks (Hospitality & Luxury Villas, Ops-Heavy SMEs & Clinics, Startups & SaaS MVPs).
   * **Pagina vs. Alternatives Comparison Matrix (`components/comparison-matrix.tsx`):** Clear side-by-side vs. *Local WP Template Shops* and *Enterprise Consultancies*.
   * **Interactive OTA Commission / Efficiency ROI Calculator (`components/roi-calculator.tsx`):** Client widget letting villa/hotel & SME owners quantify annual savings.
   * **Productized 3-Tier Overview + Founder Credibility + CTA.**
2. **Work Index & Deep-Dive Case Studies (`/[locale]/work` + `/[locale]/work/[slug]`):**
   * Instant client-side category filtering on cached project data (`0ms` server latency).
   * Dedicated static case study pages (`generateStaticParams` for `en` & `th`) following **Constraint → Architecture → Engineering Decisions → Outcome**:
     * `/work/paradise-pool-villas` (*Next.js 16 + Neon Postgres + Vercel Blob + custom `/admin`*)
     * `/work/legal-document-saas` (*Multi-tenant SaaS MVP, Stripe RBAC, Docker/GCP PDF worker queue*)
     * `/work/headless-commerce` (*Custom Shopify Storefront API & MedusaJS commerce platforms*)
     * `/work/forthweb` (*Browser-native WebCodecs media processing tools*)
3. **About & Principal Engineer Page (`/[locale]/about`):**
   * Story, Melbourne + Craate Creative background, engineering principles, and Thailand/APAC/EU/US coverage.
4. **Interactive Brief & AI Scope Intake (`/[locale]/contact`):**
   * Selectable project-type pills, budget band & timeline chips, LINE OA / WhatsApp / Email direct fast-lanes, and an optional **AI Scope Preview** connected to Phase 5's Go backend.

---

## Phase 5: Go (`net/http` + `sqlc` + PostgreSQL) Backend, AI Engine & Client Portal (`/portal`) `[ ] Next`

Re-introduce a lean, idiomatic **Go 1.22+ (`backend/`)** service dedicated exclusively to Pagina's live AI tools and Client Platform (keeping the separate invoicing SaaS archived on `archive/invoicing-v1`):

```text
backend/
├── cmd/server/main.go               <- Minimal entrypoint wiring config, pgx pool, worker pool, HTTP server
├── internal/
│   ├── config/                      <- Env config (PORT, DATABASE_URL, OPENAI_API_KEY, LINE_CHANNEL_SECRET, JWT_SECRET)
│   ├── db/                          <- sqlc-generated type-safe queries & pgx/v5 transactions
│   ├── ai/                          <- LLM client for structured scope estimation & bilingual (EN/TH) brief synthesis
│   ├── pdf/                         <- Branded technical proposal / scope PDF generator
│   ├── worker/                      <- Native Go goroutine worker pool (async PDF rendering, email, LINE OA alerts)
│   └── server/                      <- net/http 1.22+ method+path handlers & auth/CORS middleware
└── sql/
    ├── schema/                      <- PostgreSQL migrations (leads, ai_briefs, clients, projects, milestones, deliverables)
    └── queries/                     <- Raw .sql files compiled by sqlc
```

### Key Backend Capabilities
1. **On-Site AI Scope & Architecture Estimator (`POST /api/v1/briefs/estimate`):**
   * Accepts structured form inputs from `/[locale]/contact`, checks Turnstile/rate-limit, uses Go `internal/ai` to generate a realistic technical scope (suggested architecture, phases, risks, estimated timeline & tier), saves the lead in PostgreSQL, and dispatches a goroutine job for branded PDF generation + Resend email + LINE alert.
2. **Pagina Client Platform (`/portal` + `/api/v1/portal/*`):**
   * Authenticated client workspace (magic-link or JWT auth) where active clients view live sprint milestones, test staging preview URLs, approve deliverables, access technical documentation, and view project/retainer status.
   * Admin mutations in `/portal` can call Next.js's signed `POST /api/revalidate` hook if published case-study metrics or portal updates touch cached frontend tags.
