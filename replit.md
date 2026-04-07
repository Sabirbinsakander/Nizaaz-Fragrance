# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

### Nizaaz — Luxury Attar & Perfume Ecommerce (`artifacts/nizaaz`)
- **Route**: `/` (root)
- **Stack**: React + Vite + Tailwind CSS + Framer Motion + Three.js
- **Pages**:
  - `/` — Hero landing page with animated 3D perfume bottle scene
  - `/category/attar` — Attar product collection (8 products)
  - `/category/perfumes` — Perfumes collection (8 products)
  - `/product/:id` — Product detail with size selection, add-to-cart, buy now
  - `/cart` — Shopping cart with quantity management
  - `/checkout` — Checkout form (shipping + payment) with order confirmation
- **Features**:
  - Sticky glassmorphism navbar with mobile menu
  - Three.js 3D perfume bottle (with CSS fallback)
  - Framer Motion scroll animations, parallax effects
  - Cart context with persistent state
  - Form validation via react-hook-form + zod
  - Dark luxury theme: deep black/charcoal + warm gold (#C9A84C)
  - Cormorant Garamond serif + Inter sans-serif typography
  - Real product images generated via AI (attar bottles, perfume flacons)
