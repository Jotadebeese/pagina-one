# AGENTS.md — Pagina Invoicing Engine

> Single source of truth for AI agents and pair-programming sessions in this repository.
> Read this FIRST before modifying any frontend or backend code.

---

## 1. Product & Architecture Rules

* **Single Product Focus:** Pagina is a dedicated **Contractor Time Tracking & Automated Invoicing Application** (not an agency hub or multi-app monorepo).
* **No CMS Wrappers:** Never introduce PayloadCMS, Strapi, or heavy ORMs. Financial ledgers and time tracking use raw PostgreSQL migrations (`backend/sql/schema/`) and type-safe SQL code generation (`sqlc`).
* **Clean Two-Tier Split:**
  * `frontend/` — Next.js 15 (App Router) + React 19 + TypeScript + Tailwind CSS v4.
  * `backend/` — Go 1.22+ (`net/http`, `pgx/v5`, `sqlc`, native goroutine worker pool).

---

## 2. Frontend Conventions (`frontend/` — `portfolio_2025` Standard)

### Route Groups & Thin Pages
* `src/app/(marketing)/` — Public landing page (`/`).
* `src/app/(app)/` — Contractor application (`/dashboard`, `/time`, `/invoices`, `/invoices/new`, `/clients`).
* **Keep `src/app/**/page.tsx` files thin:** Pages define `metadata` (or `generateMetadata`) and render the domain container from `@/components/<domain>`. All interactive state, sub-components, and helpers belong inside `src/components/<domain>/`.

### Feature Component Organization (`src/components/<domain>/`)
Follow the modular structure established in `portfolio_2025`:
```text
src/components/<domain>/
├── index.tsx              ← Main domain container
├── types.ts               ← Domain-specific interfaces (if not global in @/lib/types)
├── schema.ts              ← Validation schemas
├── actions.ts             ← Server Actions / mutations
├── components/            ← Kebab-case sub-components (e.g., invoice-builder.tsx)
└── utils/                 ← Pure domain helper functions
```

### Styling & Design System (Tailwind CSS v4)
* Configured in `src/app/globals.css` via `@theme inline` (no `tailwind.config.js`).
* **Color Tokens:**
  * `bg-background` (`#eeeeee`) / `text-foreground` (`#181411`)
  * `bg-utils-scent-orange` / `text-utils-scent-orange` (`#ff9900`)
  * `bg-utils-scent-gray-01` (`#e6d9d1`)
  * `border-border-color` (`#cecece`) — use subtle dashed borders (`border-dashed border-border-color`) for section dividers.
* **Typography:** Loaded via `next/font/google` in `src/app/layout.tsx` (`DM_Sans` as `--font-dm-sans` and `Roboto` as `--font-roboto`). Headings use tight tracking (`-0.02em`) with `font-weight: 200` on `h1`/`h4` and `600` on subheaders.
* **Tailwind v4 Rule:** Never use `@apply ... !important;` — use the prefix syntax `@apply !bg-foreground` if needed.

---

## 3. Go Backend Conventions (`backend/`)

1. **Flat Package Hierarchy (`internal/`):**
   * Do not create Java-style `controllers/`, `services/`, `repositories/`, or `dto/` folders.
   * Keep packages flat and focused by domain/mechanism: `internal/config`, `internal/server`, `internal/db`, `internal/pdf`, `internal/worker`.
2. **Explicit Dependency Injection:**
   * Wire all dependencies explicitly in `cmd/server/main.go` and pass them into struct constructors (`server.New(...)`, `worker.NewPool(...)`). Avoid global mutable state.
3. **Standard Library Routing (Go 1.22+ `http.ServeMux`):**
   * Use method + pattern strings (`"GET /api/v1/invoices"`, `"DELETE /api/v1/time-entries/{id}"`) and extract path params via `r.PathValue("id")`.
4. **Financial Ledger Invariants:**
   * Creating an invoice from time entries **must** execute inside a single PostgreSQL transaction so `time_entries.invoiced` is flipped to `TRUE` atomically.
   * Once an invoice is marked `sent` or `paid`, its line items and linked time entries are immutable.
