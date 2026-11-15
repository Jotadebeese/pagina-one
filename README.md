# Pagina

> Custom web applications, booking & operations systems, and digital platforms—engineered in Thailand for local businesses and global teams.

---

## Repository Structure

```text
pagina-one/
├── frontend/               <- Next.js 15 + React 19 + TypeScript + Tailwind CSS v4
│   ├── public/images/      <- Pagina SVG marks, wordmarks, and UI assets
│   └── src/
│       ├── app/            <- Root shell, globals.css, and (marketing) route group
│       ├── components/     <- Modular domain components (navbar, footer, home, work, contact)
│       └── lib/            <- Shared utilities (cn)
├── AGENTS.md               <- Architecture & design conventions
└── package.json            <- Root convenience scripts
```

## Development

Run from the repository root (`pnpm`) or directly inside `frontend/`:

```bash
pnpm dev        # Start Next.js dev server
pnpm build      # Production build
pnpm typecheck  # TypeScript check (tsc --noEmit)
pnpm lint       # Next.js ESLint
```

## Archived Invoicing Engine

The standalone Go + PostgreSQL (`sqlc`) + Next.js contractor time-tracking and invoicing app was archived cleanly prior to pivoting this repository back to the Pagina agency site:

* **Branch:** `archive/invoicing-v1`
* **Tag:** `invoicing-v1`
