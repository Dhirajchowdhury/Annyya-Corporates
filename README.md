# Annya Corporate – V1 Website

Modern corporate real-estate web platform foundation for **Annya Corporate Pvt. Ltd.**, engineered as a TypeScript monorepo with Next.js App Router and Express.

## Technology Stack

- **Frontend:** Next.js (App Router, TypeScript)
- **Styling:** Tailwind CSS v4 + CSS Design Tokens
- **Animations:** GSAP (`ScrollTrigger`) + Motion for React
- **Backend API:** Node.js + Express (TypeScript)
- **Database (Deferred Integration):** Supabase PostgreSQL + Prisma ORM
- **Media Organization:** Local source-media library (`Assets/`) + Next.js static assets (`apps/web/public/assets/`)
- **Maps (Planned):** OpenStreetMap

## Monorepo Structure

```text
Assets/                   Organized source-media library (branding, hero, projects, gallery, videos, documents)
apps/
  web/
    public/assets/        Website-ready static media served at /assets/...
    src/                  Next.js App Router frontend & BFF proxy (/api/*)
  api/
    src/                  Standalone Express REST API (/api/v1/*)
packages/
  shared/                 Shared TypeScript types, constants & Zod schemas (@annya/shared)
docs/
  architecture/
  design-system/
  development/
scripts/
  dev.mjs                 Unified development supervisor
```

## Quick Start

```bash
npm install
npm run dev
```

- **Phase 1 Overview:** `http://localhost:3000/`
- **Design System Preview:** `http://localhost:3000/design-system`
- **BFF → Express Health Check:** `http://localhost:3000/api/health`
- **Express API Direct Health:** `http://127.0.0.1:4000/api/v1/health`

## Documentation

- [System Overview](docs/architecture/system-overview.md)
- [Getting Started](docs/development/getting-started.md)
- [Design Tokens](docs/design-system/design-tokens.md)
- [Typography](docs/design-system/typography.md)
- [Components](docs/design-system/components.md)
- [Responsive Guidelines](docs/design-system/responsive-guidelines.md)
- [Animation Guidelines](docs/design-system/animation-guidelines.md)
