# AGENTS.md — Pagina Agency Website

> Single source of truth for AI agents and pair-programming sessions in this repository.
> Read this FIRST before modifying any code.

---

## 1. Brand & Product Positioning

* **Brand Name:** **Pagina** (linked to [`jotadebeese.com`](https://jotadebeese.com)).
* **What We Build:** Custom web applications, booking & operations platforms, and automated software systems—built in Thailand for local businesses and global teams.
* **Domain Config:** Keep the canonical site URL (`NEXT_PUBLIC_SITE_URL`) and contact channels configurable via environment/config while finalizing the primary domain (shortlist: `paginaworks.com` / `pagina.works`).
* **Archived Invoicing App:** The standalone Go + Next.js contractor time-tracking & invoicing engine previously built in this repo is preserved intact on git branch `archive/invoicing-v1` (tag `invoicing-v1`). Do not re-introduce invoicing backend/ledger routes here.

---

## 2. Frontend Conventions (`frontend/` — `portfolio_2025` Standard)

### Tech Stack
* **Next.js 15 (App Router)** + **React 19** + **TypeScript** + **Tailwind CSS v4**.
* Single cohesive Next.js app in `frontend/` (no monorepo wrappers).

### Route Groups & Thin Pages
* `src/app/(marketing)/` — Public agency pages (`/`, `/work`, `/contact`).
* **Keep `src/app/**/page.tsx` files thin:** Pages define `metadata` (or `generateMetadata`) and render the domain container from `@/components/<domain>`. All interactive state, sub-components, and helpers belong inside `src/components/<domain>/`.

### Feature Component Organization (`src/components/<domain>/`)
Follow the modular structure established in `portfolio_2025`:
```text
src/components/<domain>/
├── index.tsx              <- Main domain container
├── types.ts               <- Domain-specific interfaces
├── components/            <- Kebab-case sub-components
└── utils/                 <- Pure domain helper functions
```

### Styling & Design System (Tailwind CSS v4)
* Configured in `src/app/globals.css` via `@theme inline` (no `tailwind.config.js`).
* **Color Tokens:**
  * `bg-background` (`#eeeeee`) / `text-foreground` (`#181411`)
  * `bg-utils-scent-orange` / `text-utils-scent-orange` (`#ff9900`)
  * `bg-utils-scent-gray-01` (`#e6d9d1`)
  * `border-border-color` (`#cecece`) — use subtle dashed borders (`border-dashed border-border-color`) for section dividers.
* **Typography:** Loaded via `next/font/google` in `src/app/layout.tsx` (`DM_Sans` as `--font-dm-sans` and `Roboto` as `--font-roboto`). Headings use tight tracking (`-0.02em`) with `font-weight: 200` on `h1`/`h4` and `600` on subheaders.
* **Tone:** Plainspoken, pragmatic engineering voice—no corporate fluff or generic agency buzzwords.
* **Tailwind v4 Rule:** Never use `@apply ... !important;` — use the prefix syntax `@apply !bg-foreground` if needed.
