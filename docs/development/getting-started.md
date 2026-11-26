# Getting Started – Annya Corporate V1

## 1. Prerequisites

- Node.js `>= 20` (tested on `v22.x`)
- npm `>= 10`

## 2. Installation

From the repository root:

```bash
npm install
```

Copy `.env.example` when local overrides are needed (never commit real secrets):

- `apps/web/.env.local` (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_API_PROXY_PREFIX`, `INTERNAL_API_URL`)
- `apps/api/.env` (`NODE_ENV`, `API_PORT`, `CORS_ORIGIN`)

No external database or cloud-storage credentials are required for the current design-system and frontend foundation stage.

## 3. Development Commands

```bash
# Run both Next.js (port 3000) and Express API (port 4000)
npm run dev

# Run Next.js frontend independently
npm run dev:web

# Run Express API independently
npm run dev:api

# Type-check all workspaces
npm run lint

# Run unit tests across all workspaces
npm test

# Production build
npm run build
```

## 4. Deferred Configuration (Upcoming Phases)

1. **Database Integration:** Supabase PostgreSQL + Prisma (`DATABASE_URL`, `DIRECT_URL`) when database-backed API routes begin.
2. **Client Assets:** Place master assets under `Assets/` and website-ready optimized files under `apps/web/public/assets/`.
3. **External CRM Boundary:** API endpoint and authentication contract once the separate CRM application is ready for integration.
