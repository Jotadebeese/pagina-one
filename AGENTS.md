<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This project uses **Next.js 16** (App Router with `cacheComponents: true`) alongside **Tailwind CSS v4** and **React 19**. APIs, conventions, and file structure differ from legacy Pages Router, Next.js 15 `unstable_cache`, or Tailwind v3 patterns. Refer to `frontend/node_modules/next/dist/docs/` or [Next.js docs](https://nextjs.org/docs) and this file before writing code.
<!-- END:nextjs-agent-rules -->

---

# AGENTS.md — Pagina Agency Website & Platform Blueprint

> Single source of truth for AI agents and pair-programming sessions in `pagina-one`.
> Read this FIRST before modifying any code.

---

## 1. Project Overview & Brand Positioning

* **Brand Name:** **Pagina** (linked to [`jotadebeese.com`](https://jotadebeese.com)).
* **What We Build:** Custom web applications, booking & operations platforms, and automated software systems—engineered in Thailand for local businesses and global teams.
* **Domain Config:** Keep the canonical site URL (`NEXT_PUBLIC_SITE_URL`) and contact channels configurable via environment/config while finalizing the primary domain (shortlist: `paginaworks.com` / `pagina.works`).
* **Archived Invoicing App:** The standalone Go + PostgreSQL (`sqlc`) + Next.js contractor time-tracking & invoicing engine previously built in this repo is preserved intact on git branch `archive/invoicing-v1` (tag `invoicing-v1`). Do **not** re-introduce invoicing backend/ledger routes into this repository.

---

## 2. Directory & Component Conventions (`frontend/src/` — `portfolio_2025` Standard)

Follow the modular, domain-driven structure proven in `portfolio_2025`:

### Route Layer (`src/app/`)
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
└── (marketing)/
    ├── page.tsx                    <- Root redirect/rewrite to default locale (/en or detected locale)
    └── [locale]/
        ├── layout.tsx              <- Locale shell (Navbar, Footer, JSON-LD, lang attribute)
        ├── page.tsx                <- Agency Home (renders <HomeView />)
        ├── work/
        │   ├── page.tsx            <- Case studies index (renders <WorkView />)
        │   ├── loading.tsx         <- Skeleton matching WorkView layout
        │   └── [slug]/
        │       ├── page.tsx        <- Deep-dive case study (renders <CaseStudyView />)
        │       └── loading.tsx     <- Skeleton matching CaseStudyView layout
        ├── services/
        │   └── page.tsx            <- Capabilities & engagement tiers (renders <ServicesView />)
        ├── process/
        │   └── page.tsx            <- Engineering workflow & stack (renders <ProcessView />)
        └── contact/
            └── page.tsx            <- Project brief & Thailand/global channels (renders <ContactView />)
```

### Feature Component Modules (`src/components/<domain>/`)
Every feature domain is self-contained inside `src/components/<domain>/`:

```text
frontend/src/components/<domain>/
├── index.tsx                       <- Main domain entry container
├── components/                     <- Kebab-case sub-components (e.g., project-card.tsx, project-loop-video.tsx, roi-calculator.tsx)
├── layouts/                        <- Section layouts + matching *-skeleton.tsx loading placeholders
├── actions.ts                      <- "use server" actions (Zod validation, honeypot, Turnstile check)
├── schema.ts                       <- Zod validation schemas
├── types.ts                        <- Domain-specific TypeScript interfaces
└── utils/                          <- Pure domain helper functions
```

### Shared Infrastructure (`src/lib/`)
Keep cross-cutting helpers strictly organized in `src/lib/`:

```text
frontend/src/lib/
├── cache/                          <- CACHE_TAGS constants and updateTag / revalidateTag helpers
├── i18n/                           <- locales config (["en", "th"]), getDictionary(locale), path localizers
│   └── dictionaries/               <- Typed en.ts and th.ts server-only translation dictionaries
├── security/                       <- Cloudflare Turnstile verification, honeypot checks, security headers
├── seo/                            <- JSON-LD builders (ProfessionalService, WebSite, CreativeWork, FAQPage) & hreflang helpers
└── utils/                          <- cn() and pure formatting utilities
```

---

## 3. Caching, On-Demand Revalidation & Cost-Control Protocol

Operating costs must stay near **$0/month** on serverless edge/CDN hosting while delivering sub-second loads across Thai mobile networks and global visitors.

### Rule 1: Zero Short-TTL Revalidation
* **FORBIDDEN:** `export const revalidate = <seconds>` or short-interval cache profiles (`seconds`, `minutes`, `hours`). Never poll or expire cached pages/queries on frequent timers.
* **REQUIRED:** Every public page and data query uses Next.js 16 **`cacheComponents: true`** with the **`"use cache"`** directive, explicit **`cacheTag()`** keys, and **`cacheLife("max")`** (`stale: 5m`, `revalidate: 30d`, `expire: never`), and is invalidated **on demand** when content changes via:
  * `updateTag(tag)` inside Server Actions (immediate read-your-own-writes expiration, matching `paradisepoolvillas`).
  * `revalidateTag(tag, "max")` + `revalidatePath()` inside signed `POST /api/revalidate` webhooks (or CMS hooks if added later).

### Rule 2: `"use cache"` + `cacheTag()` + `cacheLife("max")` Pattern
All server-side data fetchers live in dedicated query/data modules and start their body with `"use cache"`:
* Call `cacheTag(...)` with constants from `CACHE_TAGS` (`projects`, `case-studies`, `services`, `site-copy`) and per-item tags (`case-study-${slug}`).
* Call `cacheLife("max")` so cached entries live indefinitely in the edge/server cache until `updateTag` or `revalidateTag` runs.
* Wrap any truly request-time Client/dynamic components (e.g., `usePathname()` or request-dependent UI) in clean Suspense boundaries when required by `cacheComponents`.

### Rule 3: Asset, Script & Compute Egress Guards (Proven in `portfolio_2025`)
* **Loop Videos (`ProjectLoopVideo`):** Always set `preload="none"` and defer `<source>` attachment until the element approaches the viewport via `IntersectionObserver` (`rootMargin: "150px 0px"`). Offscreen demo videos must consume **0 bytes** of CDN/Blob bandwidth on initial load.
* **Lazy Bot Protection (`Cloudflare Turnstile`):** Never load Turnstile scripts eagerly on landing pages. Mount the widget lazily only when the user opens or focuses the contact/brief form (`inert` when hidden), saving ~1.78 MB of third-party JS on initial page load.
* **Client-Side Filtering on Static Data:** Fetch case-study/project cards at build time and filter by industry/capability tag instantaneously on the client (`0ms` server/DB cost, zero query round-trips).
* **Static Dictionaries:** Never ship unused translation dictionaries to the client bundle—resolve `getDictionary(locale)` in Server Components and pass only needed props down to Client Components.

---

## 4. Bilingual Localization (`en` & `th`) & Typography Rules

* **Supported Locales:** `en` (English — international/expat/B2B) and `th` (Thai — local SMEs, hospitality, clinics, real estate).
* **Static Locale Generation:** `[locale]` routes implement `generateStaticParams()` returning `[{ locale: "en" }, { locale: "th" }]` so both language trees compile to static HTML at build time.
* **SEO & `hreflang`:** Every localized page emits canonical URLs and `alternates.languages` (`en`, `th`, `x-default`) plus matching `<html lang={locale}>`.
* **Typography (`next/font/google`):**
  * Latin Body & UI: `DM_Sans` (`--font-dm-sans`)
  * Latin Headings: `Roboto` (`--font-roboto`), `font-weight: 200` on `h1`/`h4`, `600` on subheaders, `letter-spacing: -0.02em`.
  * Thai Script: `IBM_Plex_Sans_Thai` (`--font-ibm-plex-thai`) for crisp modern readability across desktop and mobile.
* **CRITICAL Thai Typography CSS Rule:** Negative letter-spacing (`-0.02em`) and tight line heights break Thai tone marks (`วรรณยุกต์`) and stacked upper/lower vowels. Under `:lang(th)` in `globals.css`, **always** reset heading `letter-spacing: 0em` and set comfortable `line-height` (`1.45`–`1.65`) and font-weight (`400`/`600`, avoiding ultra-thin `200` on complex Thai glyphs).

---

## 5. Tailwind CSS v4 & Signature Design System (`jotadebeese.com` DNA)

* Configured in `src/app/globals.css` via `@theme inline` (no `tailwind.config.js`).
* **Color Tokens:**
  * Background Canvas: `bg-background` (`#eeeeee`) / Dark `#181411`
  * Foreground Text: `text-foreground` (`#181411`) / Dark `#cecece`
  * Signature Brand Accent: `bg-utils-scent-orange` / `text-utils-scent-orange` (`#ff9900`)
  * Muted Paper Gray: `bg-utils-scent-gray-01` (`#e6d9d1`)
  * Neutral Borders: `border-border-color` (`#cecece`) — prefer subtle dashed borders (`border-dashed border-border-color`) and double-framed frosted tray styling over heavy drop shadows.
* **Tailwind v4 Gotcha:** Never write `@apply ... !important;` (crashes PostCSS). Use prefix syntax `@apply !bg-foreground` when needed.
* **Engineering Voice:** Plainspoken, pragmatic engineer explaining real systems and business outcomes. Never use generic corporate buzzwords (*synergy*, *bespoke holistic solutions*, *leveraging cutting-edge paradigms*).

---

## 6. Security Headers (`next.config.mjs` / `next.config.ts`)

Enforce baseline production security headers globally via `headers()` (modeled on `portfolio_2025`):
* `X-Content-Type-Options: nosniff`
* `X-Frame-Options: SAMEORIGIN`
* `X-XSS-Protection: 1; mode=block`
* `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`
* `Referrer-Policy: strict-origin-when-cross-origin`
* `Cross-Origin-Opener-Policy: same-origin-allow-popups`
* `Permissions-Policy: camera=(), geolocation=(), microphone=()`

---

## 7. Known Gotchas & Pre-Launch Guardrails

1. **Zero-Cost Static Baseline:** Do not require a live PostgreSQL server just to render agency marketing pages. Keep v1 case studies/copy typed and cached statically until an editorial CMS is genuinely needed.
2. **Form Spam Defense:** Always combine a hidden honeypot field (`hp_company`) + lazy Cloudflare Turnstile verification + Zod server validation inside `actions.ts`.
3. **Scroll & Anchor Precision:** When implementing table-of-contents or section jump links on case studies, bypass Next.js hash-cache quirks with `history.pushState()` + `element.scrollIntoView()` if clicking the active hash repeatedly.
4. **Bundle Discipline:** Audit client bundle impact with `@next/bundle-analyzer` before adding heavy charting, animation, or icon packages.
