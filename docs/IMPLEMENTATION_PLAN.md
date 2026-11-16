# Pagina — Technical Implementation Plan

> Phased engineering roadmap to scale `frontend/` into a fast, zero-TTL static-first, bilingual (`en`/`th`) agency platform following `portfolio_2025` conventions.

---

## Phase 1: `portfolio_2025` Folder Architecture & Security Foundation

1. **Harden `frontend/next.config.mjs`:**
   * Add global `headers()` matching `portfolio_2025/next.config.ts`:
     * `X-Content-Type-Options: nosniff`
     * `X-Frame-Options: SAMEORIGIN`
     * `X-XSS-Protection: 1; mode=block`
     * `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`
     * `Referrer-Policy: strict-origin-when-cross-origin`
     * `Cross-Origin-Opener-Policy: same-origin-allow-popups`
     * `Permissions-Policy: camera=(), geolocation=(), microphone=()`
   * Configure `images.remotePatterns` (e.g., `*.public.blob.vercel-storage.com`, configured canonical domain).
   * Optionally configure `@next/bundle-analyzer` (`ANALYZE=true pnpm build`) to monitor client JS budgets.

2. **Standardize `src/lib/` and `src/components/<domain>/` Directories:**
   * Create `src/lib/cache/`, `src/lib/i18n/`, `src/lib/security/`, `src/lib/seo/`, and `src/lib/utils/`.
   * Structure every feature domain (`home`, `work`, `services`, `process`, `contact`, `navbar`, `footer`, `common`) with:
     * `index.tsx` (main container)
     * `components/` (kebab-case sub-components)
     * `layouts/` (section wrappers + matching `*-skeleton.tsx` placeholders)
     * `types.ts` (domain interfaces)
     * `utils/` (pure helpers)
     * `actions.ts` + `schema.ts` (wherever mutations/forms exist, e.g., `contact/`)

---

## Phase 2: Static-First Bilingual (`en` / `th`) Routing & Typography

1. **Locale Routing (`src/app/(marketing)/[locale]/`):**
   * Define `export const locales = ["en", "th"] as const;` and `export const defaultLocale = "en";` in `src/lib/i18n/config.ts`.
   * Move agency pages under `src/app/(marketing)/[locale]/`:
     * `/[locale]` (`page.tsx`)
     * `/[locale]/work` (`page.tsx` + `loading.tsx`)
     * `/[locale]/work/[slug]` (`page.tsx` + `loading.tsx`)
     * `/[locale]/services` (`page.tsx`)
     * `/[locale]/process` (`page.tsx`)
     * `/[locale]/contact` (`page.tsx`)
   * Implement `generateStaticParams()` in `[locale]/layout.tsx` (and `[slug]/page.tsx`) returning both `"en"` and `"th"` so every page compiles to static CDN HTML at build time (`○ Static` / `● SSG`).
   * Keep root `/` redirecting cleanly (or defaulting via static root page / `proxy.ts` or middleware without forcing dynamic rendering on every request).

2. **Server-Side Dictionaries (`src/lib/i18n/dictionaries/`):**
   * Create strictly typed `en.ts` and `th.ts` dictionaries implementing a shared `Dictionary` interface (enforcing parity at compile time via `tsc --noEmit`).
   * Resolve `await getDictionary(locale)` in Server Components only; never bundle both languages into client JS.
   * Build `<LocaleSwitcher />` inside `components/navbar/components/locale-switcher.tsx` preserving the active route path across `/en/...` and `/th/...`.

3. **Thai + Latin Typography (`layout.tsx` & `globals.css`):**
   * Add `IBM_Plex_Sans_Thai` (`--font-ibm-plex-thai`) alongside `DM_Sans` (`--font-dm-sans`) and `Roboto` (`--font-roboto`) via `next/font/google`.
   * Set `<html lang={locale}>` dynamically per `[locale]` layout.
   * Add `:lang(th)` CSS rules in `globals.css`:
     * Apply `--font-ibm-plex-thai` as primary font stack for Thai body and headings.
     * Override heading `letter-spacing: 0em` (preventing broken Thai character spacing) and set heading/body `line-height` to `1.45`–`1.65` so tone marks (`วรรณยุกต์`) and stacked vowels render cleanly.

---

## Phase 3: Zero-TTL Caching, Egress Guards & SEO / AI Discovery

1. **Next.js 16 `"use cache"` Layer (`src/lib/cache/index.ts`):**
   * Enable `cacheComponents: true` in `next.config.mjs` (matching `paradisepoolvillas`).
   * Use `"use cache"` + `cacheTag(...)` + `cacheLife("max")` in all server data queries so cached results live until invalidated on demand (`expire: never`).
   * Define explicit `CACHE_TAGS` (`projects`, `case-studies`, `services`, `site-copy`) and export `updateTag` / `revalidateTag(tag, "max")` helpers.
   * Add `src/app/api/revalidate/route.ts` accepting a signed `REVALIDATION_SECRET` header/token and calling `revalidateTag(tag, "max")` + `revalidatePath()` on demand. **Zero short-TTL `revalidate: <seconds>` timers anywhere.**

2. **Bandwidth & Script Egress Guards:**
   * Port `ProjectLoopVideo` (`src/components/common/project-loop-video.tsx`) with `preload="none"` and `IntersectionObserver` (`rootMargin: "150px 0px"`) so showcase MP4/WebM loops fetch zero bytes until scrolled near the viewport.
   * Gate Cloudflare Turnstile script loading in `components/contact/` behind first user interaction / focus (with `inert` or unmounted script until triggered), preventing ~1.78 MB of eager Turnstile JS from dragging down landing PageSpeed.
   * Keep `/[locale]/work` filtering (by industry or system type) 100% client-side over build-time static data (`0ms` server latency, zero DB reads).

3. **SEO, Structured Data & `llms.txt`:**
   * `src/app/sitemap.ts`: Generate entries for all `en` and `th` static routes and case studies with `alternates.languages`.
   * `src/app/robots.ts`: Allow all crawlers; disallow `/api/`.
   * `src/lib/seo/json-ld.ts`: Emit `ProfessionalService` + `WebSite` JSON-LD on home/layout and `CreativeWork` JSON-LD on `/work/[slug]`.
   * `src/app/llms.txt/route.ts`: Serve a clean markdown profile summarizing Pagina's engineering stack, service tiers, Thailand/remote coverage, and flagship work for AI search crawlers.

---

## Phase 4: Core Agency Views, Case Studies & Interactive Proof

1. **Home (`src/components/home/`):**
   * **Hero (`components/hero-section.tsx`):** Pagina SVG wordmark, sharp value prop for custom web apps, booking/operations platforms, and systems, plus direct CTAs (`/contact`, `/work`).
   * **Capabilities Bento (`components/capabilities-grid.tsx`):** 3 core engineering pillars (Web Apps, Operations/Booking Platforms, Backend & AI Automation) using `portfolio_2025` dashed borders and `#ff9900` markers.
   * **Featured Work Spotlight (`components/featured-work.tsx`):** Highlighting `paradisepoolvillas.com` and custom software architecture highlights.
   * **Interactive ROI / OTA Commission Calculator (`components/roi-calculator.tsx`):** Lightweight client widget letting hospitality/SME owners estimate annual savings from moving direct bookings & operations onto a fast custom platform.
   * **Engagement Tiers (`components/engagement-tiers.tsx`):** Transparent 3-tier scope overview (High-Velocity Web Platform, Custom Operations MVP, Technical Partner Retainer).

2. **Work & Case Studies (`src/components/work/`):**
   * **Index (`index.tsx` + `components/work-filter-grid.tsx`):** Instant client-side category filtering + `layouts/work-skeleton.tsx`.
   * **Case Study Detail (`components/case-study-detail.tsx`):** Architecture breakdown (Problem → System Architecture → Stack → Outcome) for:
     1. **Paradise Pool Villas (`paradisepoolvillas.com`)** — Fast Next.js hospitality platform & direct-booking foundation in Thailand.
     2. **Systems & Product Engineering (`jotadebeese.com` / `forthweb`)** — Proof of browser-native WebCodecs media engines, automated Go/Node worker pipelines, and high-craft UI engineering.

3. **Contact & AI-Ready Brief Intake (`src/components/contact/`):**
   * `schema.ts`: Zod validation for Name, Email/LINE ID/WhatsApp, Project Type, Budget Band, and Scope Summary.
   * `actions.ts`: `"use server"` action checking honeypot (`hp_company`), verifying Cloudflare Turnstile token, and delivering leads via Resend / webhook (plus optional LINE Notify / Google Apps Script brief pipeline).
   * Direct fast-lane cards for **LINE Official Account**, **WhatsApp**, and **Email**.

---

## Phase 5: Optional CMS / Backend Extension Path (Post-v1)

Keep v1 100% database-free and static on Vercel/Cloudflare CDN until editorial scale justifies a backend:
* **If non-technical Thai/EN content editing is needed later:** Attach **Payload CMS v3** + **Neon PostgreSQL** + **Vercel Blob** (reusing the exact `devAwareCache` + `afterChange` `revalidateTag(..., { expire: 0 })` architecture from `portfolio_2025`), so public pages remain cached forever at the edge and Neon scales to zero between edits.
* **If client demos or heavy async workers (PDF proposals, AI triage) are needed:** Deploy a single lightweight **Go** (`net/http`) microservice alongside the Next.js frontend rather than bloating the web app bundle.
