<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This project uses **Next.js 16** (App Router with `cacheComponents: true`) alongside **Tailwind CSS v4** and **React 19** in `frontend/`, paired with a planned **Go (`net/http` + `sqlc` + PostgreSQL)** backend in `backend/` for on-site AI tooling and the Client Platform (`/portal`). APIs and file structure differ from legacy Pages Router or Next.js 15 `unstable_cache` patterns. Refer to `frontend/node_modules/next/dist/docs/` or [Next.js docs](https://nextjs.org/docs) and this file before writing code.
<!-- END:nextjs-agent-rules -->

---

# AGENTS.md — Pagina Agency Website, AI Engine & Client Platform Blueprint

> Single source of truth for AI agents and pair-programming sessions in `pagina-one`.
> Read this FIRST before modifying any code.

---

## 1. Project Overview & Brand Positioning

* **Brand Name:** **Pagina** (linked to [`jotadebeese.com`](https://jotadebeese.com)).
* **What We Build:** Custom web applications, booking & operations platforms, and automated AI/software systems—engineered in Thailand for local businesses and global teams.
* **Domain Config:** Keep the canonical site URL (`NEXT_PUBLIC_SITE_URL`) and contact channels configurable via environment/config while finalizing the primary domain (shortlist: `paginaworks.com` / `pagina.works`).
* **Dual-Tier Architecture:**
  * **`frontend/` (Next.js 16):** Static-first bilingual (`en`/`th`) agency storefront (`/en/*`, `/th/*`) + authenticated Client Platform UI (`/portal`). Public marketing pages stay cached at the edge at near-$0 idle cost.
  * **`backend/` (Go 1.22+ `net/http` + `pgx/v5` + `sqlc` + PostgreSQL — Phase 5):** Lightweight compiled static binary powering live **on-site AI project scoping / proposal PDF generation**, **LINE OA webhook integrations**, and **Client Portal APIs** (`/api/v1/briefs/*`, `/api/v1/portal/*`).
* **Archived Invoicing App:** The standalone Go + PostgreSQL (`sqlc`) + Next.js contractor time-tracking & invoicing engine previously built in this repo is preserved intact on git branch `archive/invoicing-v1` (tag `invoicing-v1`). Do **not** mix standalone invoicing SaaS routes back into the agency codebase.

---

## 2. Directory & Component Conventions

### Frontend (`frontend/src/` — `portfolio_2025` Standard)
`src/app/` is strictly for routing, layouts, metadata, `generateStaticParams`, loading boundaries, SEO endpoints, and webhook handlers. **Route `page.tsx` files must remain thin Server Components** that resolve locale/data and render the container from `@/components/<domain>`.

```text
frontend/src/app/
├── layout.tsx                      <- Root HTML shell, next/font/google (DM_Sans, Roboto, IBM_Plex_Sans_Thai)
├── globals.css                     <- Tailwind CSS v4 @theme inline tokens & :lang(th) typography rules
├── sitemap.ts                      <- Dynamic bilingual sitemap with alternates.languages (en, th)
├── robots.ts                       <- Dynamic robots.txt
├── llms.txt/
│   └── route.ts                    <- Machine-readable agency summary for AI search engines
├── api/
│   └── revalidate/
│       └── route.ts                <- Signed webhook calling revalidateTag() / revalidatePath()
├── portal/                         <- Authenticated Pagina Client Platform (milestones, staging, deliverables)
└── (marketing)/
    └── [locale]/
        ├── layout.tsx              <- Locale shell (Navbar, Footer, JSON-LD, lang attribute)
        ├── page.tsx                <- Multi-section Agency Home (<HomeView />)
        ├── about/
        │   └── page.tsx            <- Studio & principal engineer (<AboutView />)
        ├── work/
        │   ├── page.tsx            <- Filterable case studies index (<WorkView />)
        │   ├── loading.tsx         <- Skeleton matching WorkView layout
        │   └── [slug]/
        │       ├── page.tsx        <- Deep-dive case study (<CaseStudyView />)
        │       └── loading.tsx     <- Skeleton matching CaseStudyView layout
        ├── services/
        │   └── page.tsx            <- Productized tiers & comparison matrix (<ServicesView />)
        ├── process/
        │   └── page.tsx            <- Engineering workflow & stack (<ProcessView />)
        └── contact/
            └── page.tsx            <- Interactive brief builder & AI estimator (<ContactView />)
```

Every feature domain is self-contained inside `src/components/<domain>/`:
```text
frontend/src/components/<domain>/
├── index.tsx                       <- Main domain entry container
├── components/                     <- Kebab-case sub-components (e.g., project-card.tsx, project-loop-video.tsx, roi-calculator.tsx)
├── layouts/                        <- Section layouts + matching *-skeleton.tsx loading placeholders
├── actions.ts                      <- "use server" actions (validation, honeypot, Turnstile check)
├── schema.ts                       <- Validation schemas
├── types.ts                        <- Domain-specific TypeScript interfaces
└── utils/                          <- Pure domain helper functions
```

Shared helpers live strictly in `src/lib/`:
```text
frontend/src/lib/
├── cache/                          <- CACHE_TAGS constants and updateTag / revalidateTag helpers
├── i18n/                           <- config.ts (client-safe), index.ts (server-only getDictionary), dictionaries/{en,th}.ts
├── security/                       <- Cloudflare Turnstile verification, honeypot checks
├── seo/                            <- JSON-LD builders & canonical helpers
└── utils/                          <- cn() and pure formatting utilities
```

### Go Backend (`backend/` — Idiomatic Flat Packages, Phase 5)
When implementing `backend/`, follow flat, concrete Go packages (`cmd/server`, `internal/{config,db,ai,pdf,worker,server}`, `sql/{schema,queries}`) compiled cleanly via `sqlc` and `pgx/v5`, using native goroutine worker pools for async AI/PDF/LINE/email tasks.

---

## 3. Caching, On-Demand Revalidation & Cost-Control Protocol

Operating costs for public agency traffic must stay near **$0/month** on serverless edge/CDN hosting while delivering sub-second loads across Thai mobile networks and global visitors.

### Rule 1: Zero Short-TTL Revalidation
* **FORBIDDEN:** `export const revalidate = <seconds>` or short-interval cache profiles (`seconds`, `minutes`, `hours`). Never poll or expire cached pages/queries on frequent timers.
* **REQUIRED:** Every public page and data query uses Next.js 16 **`cacheComponents: true`** with the **`"use cache"`** directive, explicit **`cacheTag()`** keys, and **`cacheLife("max")`** (`stale: 5m`, `revalidate: 30d`, `expire: never`), and is invalidated **on demand** via:
  * `updateTag(tag)` inside Server Actions (immediate read-your-own-writes expiration).
  * `revalidateTag(tag, "max")` + `revalidatePath()` inside signed `POST /api/revalidate` webhooks.

### Rule 2: Client/Server Boundary & Egress Guards
* **Client-Safe i18n Config:** Keep `locales`, `Locale`, and `localizePath` inside `src/lib/i18n/config.ts`—never import server-only `"use cache"` dictionaries (`src/lib/i18n/index.ts`) from `"use client"` components.
* **Loop Videos (`ProjectLoopVideo`):** Always set `preload="none"` and defer `<source>` attachment via `IntersectionObserver` (`rootMargin: "150px 0px"`).
* **Lazy Bot Protection (`Cloudflare Turnstile`):** Never load Turnstile scripts eagerly on landing pages; mount lazily only on first form focus/interaction (`hasInteracted`).
* **Client-Side Filtering on Static Data:** Fetch case studies at build time and filter by category instantaneously on the client (`0ms` server/DB cost).

---

## 4. Bilingual Localization (`en` & `th`) & Typography Rules

* **Supported Locales:** `en` and `th`, statically generated via `generateStaticParams()` under `(marketing)/[locale]/`.
* **Fonts (`next/font/google`):** `DM_Sans` (`--font-dm-sans`), `Roboto` (`--font-roboto`), and `IBM_Plex_Sans_Thai` (`--font-ibm-plex-thai`).
* **CRITICAL Thai Typography CSS Rule:** Under `:lang(th)` in `globals.css`, always reset heading `letter-spacing: 0em`, increase `line-height` (`1.45`–`1.65`), and use `font-weight: 400`/`600` (avoiding `200`) so Thai vowels and tone marks (`วรรณยุกต์`) never clip or collide.

---

## 5. Tailwind CSS v4 & Signature Design System (`jotadebeese.com` DNA)

* Configured in `src/app/globals.css` via `@theme inline` (no `tailwind.config.js`).
* **Tokens:** `bg-background` (`#eeeeee`), `text-foreground` (`#181411`), `bg-utils-scent-orange` (`#ff9900`), `bg-utils-scent-gray-01` (`#e6d9d1`), `border-border-color` (`#cecece`). Prefer clean dashed borders over heavy drop shadows.
* **Tailwind v4 Gotcha:** Never write `@apply ... !important;` — use `@apply !className` syntax.
* **Engineering Voice:** Plainspoken, pragmatic engineer explaining real systems and commercial ROI—no generic corporate fluff.

---

## 6. Security Headers (`next.config.mjs`)

Enforce globally via `headers()`:
* `X-Content-Type-Options: nosniff`
* `X-Frame-Options: SAMEORIGIN`
* `X-XSS-Protection: 1; mode=block`
* `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`
* `Referrer-Policy: strict-origin-when-cross-origin`
* `Cross-Origin-Opener-Policy: same-origin-allow-popups`
* `Permissions-Policy: camera=(), geolocation=(), microphone=()`

---

## 7. Current Project Status (Parked Nov 17, 2026)

* **Completed (`Phases 1–4`):** Next.js `16.4.6` (`cacheComponents: true`, `partialPrefetching: true`) bilingual (`en` / `th`) agency storefront generating `35/35` static pages across `/[locale]`, `/work` (+ `/work/[slug]`), `/services`, `/process`, `/about`, and `/contact`, plus `/api/revalidate`, `sitemap.ts`, `robots.ts`, `llms.txt`, and lazy Turnstile.
* **Pending Next (`Phase 5 & Launch Prep`):** Finalize domain (`paginaworks.com` / `pagina.works`), replace placeholder LINE/WhatsApp channels in `src/lib/i18n/dictionaries/{en,th}.ts`, build `backend/` Go (`net/http` + `sqlc` + PostgreSQL) AI scoping/PDF API + `/portal` Client Platform, and deploy to production.
