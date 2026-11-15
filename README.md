# Pagina — Contractor Time Tracking & Invoicing Engine

> A high-performance, zero-bloat time-to-invoice application built for independent software contractors and consultants. Log daily engineering hours in 5 seconds, automatically aggregate fortnightly pay cycles, and compile immutable PDF invoices backed by a strict PostgreSQL ledger.

---

## 1. What We Are Building

Software contractors typically bill on 14-day (fortnightly) or monthly cycles, yet most existing tools are either bloated agency suites (Harvest, QuickBooks) or manual spreadsheets prone to calculation errors. **Pagina** is a single-purpose, high-craft product designed around four core workflows:

1. **5-Second Daily Time Logger (`/time`)**
   * Keyboard-first entry form for date, client, hours, hourly rate, project tag, and engineering task summary.
   * All logged sessions enter an **Unbilled Pool** until explicitly locked into an invoice.
2. **Fortnightly Cycle Aggregator (`/dashboard`)**
   * Tracks real-time progress against contract hour targets (e.g., `72.5 / 80.0 hrs` per fortnight).
   * Calculates unbilled revenue, outstanding invoices awaiting payment, and YTD collection metrics in a single SQL query.
3. **Atomic Invoice Builder (`/invoices/new`)**
   * One-click **Auto-Pull Unbilled Time Logs** imports all unbilled sessions for a selected client and date window.
   * Executes an atomic PostgreSQL transaction (`BEGIN ... COMMIT`) that creates the invoice, inserts line items, and marks the underlying `time_entries` as `invoiced = TRUE` so hours can never be double-billed.
4. **Async Immutable PDF & Email Engine (`backend/internal/worker`)**
   * A native Go goroutine worker pool compiles clean, unalterable PDF invoices (including GST/VAT tax breakdowns and SWIFT/IBAN/BSB wire instructions) and dispatches them via email without blocking HTTP responses.

---

## 2. Tech Stack

| Layer | Technology | Rationale |
| :--- | :--- | :--- |
| **Frontend** | **Next.js 15** (App Router), **React 19**, **TypeScript** | Lean UI shell using `(marketing)` and `(app)` route groups in a single app (no monorepo bloat). |
| **Styling** | **Tailwind CSS v4**, `next/font/google` (`DM Sans` + `Roboto`) | Uses `@theme inline` CSS variables matching the `portfolio_2025` design system (`#eeeeee`, `#181411`, `#ff9900`, `#cecece`). |
| **Backend API** | **Go 1.22+** (`net/http` standard library router) | Single compiled static binary, sub-15ms cold starts, `<20MB` RAM footprint, native method+path routing (`GET /api/v1/invoices/{id}`). |
| **Database** | **PostgreSQL** + **`pgx/v5`** + **`sqlc`** | Strict ACID relational ledger. `sqlc` generates 100% type-safe Go structs directly from raw `.sql` files with zero ORM overhead. |
| **Async Jobs** | **Native Go Channels & Goroutines** | In-process worker pool (`internal/worker`) for PDF generation and Resend transactional emails. |

---

## 3. Repository & Folder Architecture

```text
pagina-one/
├── frontend/                   ← Next.js 15 Frontend (modeled on portfolio_2025)
├── backend/                    ← Idiomatic Go 1.22+ API & Worker Service
├── AGENTS.md                   ← Architectural rules & conventions for AI pair-programming
├── README.md                   ← Project blueprint, structure & build roadmap
└── package.json                ← Root convenience scripts (dev:frontend, dev:backend)
```

---

### A. Frontend Architecture (`frontend/`) — `portfolio_2025` Pattern

Following the exact organizational conventions from `portfolio_2025`:
* **`src/app/` is strictly for routing, layouts, metadata, and loading/error boundaries.** Route `page.tsx` files remain thin Server Components that render feature containers from `src/components/<domain>/`.
* **`src/components/<domain>/` holds self-contained feature modules.** Each domain folder contains an `index.tsx` entry component, a `components/` subfolder for kebab-case sub-components, and domain-specific `types.ts`, `schema.ts`, `actions.ts`, or `utils/`.

```text
frontend/
├── public/
│   └── images/                 ← Brand SVGs (square_logo.svg, full_name_logo_no_space.svg)
└── src/
    ├── app/
    │   ├── layout.tsx          ← Root HTML shell, next/font/google (DM_Sans + Roboto)
    │   ├── globals.css         ← Tailwind v4 @theme inline tokens (--utils-scent-orange, etc.)
    │   ├── (marketing)/        ← Public product landing page route group
    │   │   ├── layout.tsx      ← Marketing header & footer
    │   │   └── page.tsx        ← Landing page (/)
    │   └── (app)/              ← Authenticated contractor application route group
    │       ├── layout.tsx      ← App shell with AppNavbar & Footer
    │       ├── dashboard/
    │       │   └── page.tsx    ← Renders <Dashboard /> (/dashboard)
    │       ├── time/
    │       │   └── page.tsx    ← Renders <TimeWorkbench /> (/time)
    │       ├── invoices/
    │       │   ├── page.tsx    ← Renders <InvoicesLedger /> (/invoices)
    │       │   └── new/
    │       │       └── page.tsx← Renders <InvoiceBuilder /> (/invoices/new)
    │       └── clients/
    │           └── page.tsx    ← Renders <ClientsDirectory /> (/clients)
    │
    ├── components/
    │   ├── common/             ← Shared UI primitives
    │   │   ├── page-header.tsx ← Standardized dashed-border page header
    │   │   └── status-badge.tsx← Semantic status pills (paid, sent, draft, unbilled, void)
    │   ├── navbar/             ← App navigation bar
    │   │   ├── index.tsx
    │   │   └── components/
    │   │       └── nav-link.tsx
    │   ├── footer/
    │   │   └── index.tsx
    │   ├── dashboard/          ← Dashboard domain module
    │   │   ├── index.tsx
    │   │   └── components/     ← Metrics cards, cycle banner, recent logs/invoices
    │   ├── time/               ← Time tracking domain module
    │   │   ├── index.tsx
    │   │   └── components/     ← Fast logger form, recorded sessions table
    │   ├── invoices/           ← Invoicing domain module
    │   │   ├── index.tsx
    │   │   └── components/     ← Ledger table, status filters, invoice builder
    │   └── clients/            ← Client management domain module
    │       ├── index.tsx
    │       └── components/     ← Client cards, new client drawer/form
    │
    └── lib/
        ├── api/
        │   └── client.ts       ← Typed fetch wrapper talking to the Go backend
        ├── utils/
        │   └── format.ts       ← cn(), formatCurrency(), formatDate()
        └── types.ts            ← Shared TypeScript interfaces (Client, TimeEntry, Invoice)
```

---

### B. Go Backend Architecture (`backend/`) — Idiomatic Go Guide

If you are coming from TypeScript/Python, Go structures projects very differently from MVC frameworks (like NestJS or Django). Here are the core Go conventions used in `backend/`:

1. **No `controllers / services / repositories / models` Nesting:**
   * Go forbids circular imports at compile time. Deeply nested layer folders almost always cause circular dependency deadlocks and verbose "stuttering" names (`models.InvoiceModel`).
   * Instead, Go organizes code into **flat, concrete packages by responsibility** (`config`, `server`, `db`, `pdf`, `worker`).
2. **`cmd/server/main.go` is Tiny and Explicit:**
   * Go avoids "magic" dependency injection decorators (`@Injectable`). `main.go` is ~45 lines of plain code that loads config, starts the worker pool, passes dependencies into `server.New(cfg)`, and listens for OS shutdown signals (`SIGINT`/`SIGTERM`).
3. **`internal/` is Enforced by the Go Compiler:**
   * Any package inside `internal/` is private to this module and cannot be imported by external libraries.
4. **Files in the Same Directory Share a Package (`package server`):**
   * Inside `internal/server/`, splitting routes across `server.go`, `middleware.go`, `handle_clients.go`, `handle_time.go`, and `handle_invoices.go` lets all handlers attach methods directly to `(s *Server)` and call helpers like `writeJSON()` without importing each other.
5. **Raw SQL + `sqlc` Instead of an ORM:**
   * You write pure PostgreSQL migrations in `sql/schema/` and annotated SQL queries in `sql/queries/`. Running `sqlc generate` compiles those `.sql` files into strict, zero-allocation Go structs and functions inside `internal/db/`.

```text
backend/
├── cmd/
│   └── server/
│       └── main.go              ← Binary entrypoint: wires config, worker pool, HTTP server & graceful shutdown
├── internal/
│   ├── config/
│   │   └── config.go            ← Reads PORT, DATABASE_URL, FRONTEND_URL from environment
│   ├── server/
│   │   ├── server.go            ← Server struct + Go 1.22+ ServeMux route table
│   │   ├── middleware.go        ← CORS headers, request duration logger
│   │   ├── response.go          ← writeJSON() and writeError() HTTP helpers
│   │   ├── handle_health.go     ← GET /health, GET /api/v1/info
│   │   ├── handle_clients.go    ← GET/POST /api/v1/clients
│   │   ├── handle_time.go       ← GET/POST/DELETE /api/v1/time-entries
│   │   └── handle_invoices.go   ← GET/POST/PATCH /api/v1/invoices
│   ├── db/
│   │   └── store.go             ← Wraps pgxpool + sqlc Queries with ACID transaction helpers (ExecTx)
│   ├── pdf/
│   │   └── generator.go         ← Compiles immutable invoice PDFs from Invoice structs
│   └── worker/
│       └── pool.go              ← Buffered channel + fixed goroutine worker pool for async jobs
├── sql/
│   ├── schema/
│   │   └── 001_init.sql         ← PostgreSQL tables (users, clients, time_entries, invoices, invoice_items)
│   └── queries/
│       ├── clients.sql          ← sqlc queries for clients
│       ├── time_entries.sql     ← sqlc queries for logging & locking billable hours
│       └── invoices.sql         ← sqlc queries for invoice creation & status updates
├── sqlc.yaml                    ← sqlc code generation config (pgx/v5 driver)
└── go.mod                       ← Go module definition (module pagina-backend)
```

---

## 4. Implementation Roadmap

- [x] **Phase 1: Architectural Reset & UI Foundation**
  - Strip out monorepo & CMS wrappers; establish `frontend/` + `backend/` split.
  - Configure Tailwind v4 tokens (`#eeeeee`, `#181411`, `#ff9900`, `#cecece`) and `DM Sans` / `Roboto` fonts.
  - Build `(marketing)` landing page and `(app)` views (`/dashboard`, `/time`, `/invoices`, `/invoices/new`, `/clients`).
  - Scaffold idiomatic Go backend structure (`cmd/server`, `internal/config`, `internal/server`, `internal/db`, `internal/worker`, `sql/`).
- [ ] **Phase 2: PostgreSQL Connection & `sqlc` Codegen**
  - Add `github.com/jackc/pgx/v5/pgxpool` to `backend/go.mod`.
  - Run `sqlc generate` to populate `internal/db/` from `sql/schema/001_init.sql` and `sql/queries/*.sql`.
  - Implement `Store.CreateInvoiceTx()` in `internal/db/store.go` to atomically insert an invoice, create line items, and lock `time_entries.invoiced = TRUE`.
- [ ] **Phase 3: Live REST API Handlers**
  - Wire `handle_clients.go`, `handle_time.go`, and `handle_invoices.go` to the PostgreSQL `Store`.
  - Add `/api/v1/dashboard/summary` endpoint returning fortnightly hours, unbilled amount, outstanding total, and YTD billed in one query.
- [ ] **Phase 4: PDF Compiler & Email Worker Pool**
  - Implement server-side PDF rendering in `internal/pdf/generator.go`.
  - Connect `internal/worker/pool.go` to compile PDFs and send invoice emails via Resend when an invoice transitions to `sent`.
- [ ] **Phase 5: Frontend-to-Go Integration**
  - Connect Next.js components and Server Actions to the Go API via `src/lib/api/client.ts`.

---

## 5. Development Commands

```bash
# Start Next.js frontend (http://localhost:3000)
pnpm run dev:frontend

# Start Go API server (http://localhost:8080)
pnpm run dev:backend

# Build production frontend & Go binary
pnpm run build:frontend
pnpm run build:backend
```
