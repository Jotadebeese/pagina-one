# Pagina

> Custom web applications, booking & operations systems, and AI-enabled digital platforms—engineered in Thailand for local businesses and global teams.

---

## Current Progress & Where to Resume

> **Parked State (`dev` branch, Nov 17, 2026):** Phases 1–4 of the public bilingual storefront are complete, verified (`pnpm typecheck` + `35/35` static pages on `pnpm build`), and committed. Ready to resume with copy/domain finalization, Phase 5 (Go AI & Client Portal backend), and deployment.

### Completed (`[x]`)
* **Invoicing Engine Archive:** Preserved standalone Go + PostgreSQL (`sqlc`) + Next.js contractor invoicing codebase on branch `archive/invoicing-v1` (tag `invoicing-v1`, commit `88de168`).
* **Phase 1 (`f888906`):** `portfolio_2025` modular architecture (`src/components/<domain>/`, `src/lib/*`), global security headers, Next.js `16.4.6` + `cacheComponents: true` + `partialPrefetching: true`.
* **Phase 2 (`10a20a7`):** Static `en`/`th` `[locale]` routing (`generateStaticParams`), `IBM_Plex_Sans_Thai` + `:lang(th)` typography overrides, cached server dictionaries (`"use cache"` + `cacheLife("max")`), `<LocaleSwitcher />`, and expanded strategy/competitor/SWOT docs.
* **Phase 3 (`ecad996`):** Timing-safe `POST /api/revalidate`, bilingual `sitemap.ts`, `robots.ts`, cached `llms.txt`, JSON-LD (`ProfessionalService`, `WebSite`, `CreativeWork`), and lazy Turnstile widget.
* **Phase 4 (`cb6b929`):** Full bilingual agency UI (`35/35` static routes) — multi-section Homepage (Hero + System Blueprint card, Flagship Work Bento, Industry Wedges, Capabilities, responsive Comparison Matrix, interactive ROI Calculator, CTA banner), 4 deep-dive case studies (`/work/paradise-pool-villas`, `/work/legal-document-saas`, `/work/headless-commerce`, `/work/forthweb`) with client-side `<search>` category filtering, `/about` page, and pill-selector `/contact` brief builder.

### Next When Resuming (`[ ]`)
1. **Domain & Contact Placeholders:** Finalize domain choice (`paginaworks.com` / `pagina.works`), configure `NEXT_PUBLIC_SITE_URL`, and replace placeholder LINE/WhatsApp contact details in `frontend/src/lib/i18n/dictionaries/{en,th}.ts` plus add real case-study visuals/loops (`ProjectLoopVideo`).
2. **Phase 5 — Go (`net/http` + `sqlc` + PostgreSQL) Backend (`backend/`):** Implement `POST /api/v1/briefs/estimate` (on-site AI Scope & Proposal PDF generator + async LINE/Resend workers) and `/portal` Client Platform (project milestones, staging links, deliverables).
3. **Production Deployment:** Deploy frontend to Vercel and configure `NEXT_PUBLIC_SITE_URL`, `REVALIDATION_SECRET`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, and `CONTACT_WEBHOOK_URL`.

---

## Project Blueprints & Strategy Docs

* [**`AGENTS.md`**](./AGENTS.md) — Engineering conventions (`portfolio_2025` + `paradisepoolvillas` standards), Next.js 16 `cacheComponents` (`"use cache"` + `cacheLife("max")`), Go + `sqlc` backend pattern, bilingual (`en`/`th`) typography rules, and Tailwind v4 tokens.
* [**`docs/STRATEGY_AND_MARKET.md`**](./docs/STRATEGY_AND_MARKET.md) — Global studio teardowns (`craate.com`, `significa.co`, `bakkenbaeck.com`, `metalab.com`, `basement.studio`, `work.co`, `sanctuary.computer`), Thailand competitor directory with links, full SWOT analysis, "Missing Middle" positioning, and productized THB/USD tiers.
* [**`docs/IMPLEMENTATION_PLAN.md`**](./docs/IMPLEMENTATION_PLAN.md) — 5-phase build roadmap covering Next.js 16 static bilingual storefront, full agency pages + interactive ROI tools, and the Go + PostgreSQL backend for AI scoping and the `/portal` Client Platform.

---

## Repository Architecture

```text
pagina-one/
├── docs/
│   ├── STRATEGY_AND_MARKET.md  <- Studio teardowns, Thailand competitors + links, SWOT & pricing tiers
│   └── IMPLEMENTATION_PLAN.md  <- 5-phase Next.js 16 + Go/PostgreSQL implementation roadmap
├── frontend/                   <- Next.js 16 (App Router, cacheComponents) + React 19 + TypeScript + Tailwind CSS v4
│   ├── public/images/          <- Pagina SVG marks, wordmarks, and UI assets
│   └── src/
│       ├── app/                <- Thin routes, (marketing)/[locale], /portal, sitemap, robots, llms.txt, /api/revalidate
│       ├── components/         <- Self-contained domain modules (index.tsx, components/, layouts/, actions.ts, schema.ts)
│       └── lib/                <- cache/, i18n/ (config + server dictionaries), security/, seo/, utils/
├── backend/                    <- (Phase 5) Go 1.22+ (net/http + pgx/v5 + sqlc + PostgreSQL) for AI scoping & Client Portal
├── AGENTS.md                   <- Architecture, caching, localization & UI rules
└── package.json                <- Root convenience scripts
```

---

## Development

Run from the repository root (`pnpm`) or directly inside `frontend/`:

```bash
pnpm dev        # Start Next.js 16 dev server
pnpm build      # Production build (static prerendering for en & th routes)
pnpm typecheck  # TypeScript check (tsc --noEmit)
pnpm lint       # Next.js ESLint
```

---

## Archived Invoicing Engine

The standalone Go + PostgreSQL (`sqlc`) + Next.js contractor time-tracking and invoicing app was archived cleanly prior to pivoting this repository to the Pagina agency platform:

* **Branch:** `archive/invoicing-v1`
* **Tag:** `invoicing-v1`
