# System Architecture Overview – Annya Corporate V1

## 1. Monorepo Separation

- `apps/web`: Next.js App Router frontend (TypeScript, Tailwind CSS v4, GSAP, Motion for React). Runs independently on port `3000`.
- `apps/api`: Node.js + Express backend API (TypeScript, Helmet, CORS, Zod). Runs independently on port `4000`.
- `packages/shared`: Shared TypeScript contracts, constants, and Zod validation schemas (`@annya/shared`).

## 2. Media Organization

- `Assets/` (repository root): Organized temporary source-media library (`branding/`, `hero/`, `projects/dankuni-smart-city/`, `projects/other-projects/`, `gallery/`, `videos/`, `documents/`).
- `apps/web/public/assets/`: Website-ready static assets served directly by Next.js at `/assets/...`. Keep large source files in `Assets/` and copy only optimized website-ready assets to `apps/web/public/assets/`.

## 3. Runtime & API Communication

- Browser clients communicate only with Next.js (`apps/web`).
- Next.js BFF proxy routes (`/api/*`, starting with `/api/health`) forward internal requests to Express (`INTERNAL_API_URL/api/v1/*`).
- Database persistence (Supabase PostgreSQL via Prisma) and OpenStreetMap location views will be integrated in upcoming phases without requiring credentials during design-system development.
- The CRM system is an entirely separate external application built by another developer and will integrate later via a strict API boundary.

## 4. Phase 2 Public Homepage & Media Discovery

- Public homepage (`/`) renders `SiteHeader`, `HeroSection`, `AboutSection`, `FeaturedProjectsSection`, `DankuniHighlightSection`, `WhyChooseSection`, `EnquirySection`, and `SiteFooter`.
- `apps/web/src/lib/media.ts` inspects `apps/web/public/assets/hero/` (`hero-video.mp4`, `hero-video.webm`) and `apps/web/public/assets/branding/` (`logo.svg`, `logo.png`, `logo.webp`) on the server so client-supplied video and logo assets activate automatically without 404 console errors when absent.
- Navigation destination placeholders exist at `/about`, `/projects`, `/contact`, and `/auth` to prevent 404 links until their dedicated phases begin.
- Enquiry validation uses `@annya/shared`'s `EnquiryPayloadSchema`, prepared for future Express `/api/v1/enquiries` persistence.

## 5. Phase 3 Dankuni Smart City Experience (`/projects/dankuni-smart-city`)

- Dedicated flagship route (`/projects/dankuni-smart-city`) composed from `apps/web/src/components/dankuni/` (`DankuniNavigation`, `DankuniHero`, `DankuniOverview`, `DankuniLocation`, `DankuniAmenities`, `DankuniGallery`, `DankuniWhyChoose`, `DankuniEnquiry`, `DankuniFooter`, `DankuniScrollChoreography`).
- Retains `SiteHeader` (`64px`) with a sticky secondary horizontal navigation bar (`48px` at `top-16`) providing scroll-spy active indicators and smooth anchor scrolling (`scroll-mt-32`) across `Overview`, `Location & Connectivity`, `Amenities & Facilities`, `Project Gallery`, `Why Choose Us`, and `Contact Us`.
- Gallery media (`DANKUNI_GALLERY_MEDIA`) uses `ProjectMediaItem` (`id`, `projectSlug`, `category`, `title`, `caption`, `alt`, `src`, `aspectRatio`, `isPlaceholder`, `sortOrder`) in `apps/web/src/config/dankuni-smart-city.ts` so it maps cleanly to a future Prisma `ProjectMedia` table.
- Location section links to OpenStreetMap regional Dankuni (712311) search while holding an explicit coordinate placeholder until Annya Corporate supplies verified site latitude/longitude coordinates.

## 6. Phase 4 Master Project Catalogue (`/projects` & `/projects/[slug]`)

- **Catalogue Route (`/projects`)**: Leads with a dedicated horizontal `FeaturedProjectBanner` for `Dankuni Smart City` linking to `/projects/dankuni-smart-city` (never duplicated as an ordinary card), followed by `ProjectsIntroduction`, `ProjectsFilters` (search + dynamic category/location/status facets + data-backed sorting + mobile filter drawer), `ProjectsGrid` (`ProjectCard` + empty-results reset state), and `ProjectsPagination` (`Load More Projects` in batches of 6, ready for 25+ developments).
- **Dynamic Detail Route (`/projects/[slug]`)**: Reusable project-detail experience (`ProjectDetailHero`, `ProjectDetailGallery` with lightbox, `ProjectEnquiry`) plus a dedicated `not-found.tsx` boundary for invalid slugs while leaving `/projects/dankuni-smart-city` completely independent.
- **Data-Access Abstraction (`apps/web/src/lib/projects/`)**: `ProjectRepository` (`project-types.ts`, `project-data.ts`) decouples UI components from static data so swapping the local repository for Express + Supabase PostgreSQL + Prisma queries (and future Admin/Super Admin project publishing) requires zero UI component rewrites.
- **Per-Project Media Organization (`project-media.ts`)**: Source folders under `Assets/projects/other-projects/<slug>/` map cleanly to `apps/web/public/assets/projects/other-projects/<slug>/`. Projects without supplied site photography render an honest architectural media-pending frame instead of fabricated images, while automatically activating real photos and videos placed in their slug directory.
