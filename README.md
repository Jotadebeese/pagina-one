# Pagina

> Custom web applications, booking & operations systems, and AI-enabled digital platforms—engineered in Thailand for local businesses and global teams.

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
