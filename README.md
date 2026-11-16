# Pagina

> Custom web applications, booking & operations systems, and digital platforms—engineered in Thailand for local businesses and global teams.

---

## Project Blueprints & Strategy Docs

* [**`AGENTS.md`**](./AGENTS.md) — Engineering conventions (`portfolio_2025` architecture), zero-TTL caching & on-demand revalidation rules, bandwidth/script egress guards, bilingual (`en`/`th`) typography rules, and Tailwind v4 design tokens.
* [**`docs/STRATEGY_AND_MARKET.md`**](./docs/STRATEGY_AND_MARKET.md) — Lessons from Craate Creative & elite global studios, Thailand competitor threat matrix, "Missing Middle" market positioning, and technical/business edges.
* [**`docs/IMPLEMENTATION_PLAN.md`**](./docs/IMPLEMENTATION_PLAN.md) — 5-phase technical implementation roadmap (`portfolio_2025` module structure, `[locale]` static i18n, zero-TTL caching, interactive ROI tools, and optional CMS/Go extension path).

---

## Target Repository Architecture (`frontend/src/`)

```text
pagina-one/
├── docs/
│   ├── STRATEGY_AND_MARKET.md  <- Positioning, Craate/global learnings & Thailand competitor matrix
│   └── IMPLEMENTATION_PLAN.md  <- Phased technical build roadmap
├── frontend/                   <- Next.js 16 (App Router, cacheComponents) + React 19 + TypeScript + Tailwind CSS v4
│   ├── public/images/          <- Pagina SVG marks, wordmarks, and UI assets
│   └── src/
│       ├── app/                <- Thin routes, (marketing)/[locale], sitemap, robots, llms.txt, /api/revalidate
│       ├── components/         <- Self-contained domain modules (index.tsx, components/, layouts/, actions.ts, schema.ts)
│       └── lib/                <- cache/, i18n/dictionaries/, security/, seo/, utils/
├── AGENTS.md                   <- Architecture, caching, localization & UI rules
└── package.json                <- Root scripts (dev, build, typecheck, lint)
```

---

## Development

Run from the repository root (`pnpm`) or directly inside `frontend/`:

```bash
pnpm dev        # Start Next.js dev server
pnpm build      # Production build (static prerendering for en & th routes)
pnpm typecheck  # TypeScript check (tsc --noEmit)
pnpm lint       # Next.js ESLint
```

---

## Archived Invoicing Engine

The standalone Go + PostgreSQL (`sqlc`) + Next.js contractor time-tracking and invoicing app was archived cleanly prior to pivoting this repository back to the Pagina agency site:

* **Branch:** `archive/invoicing-v1`
* **Tag:** `invoicing-v1`
