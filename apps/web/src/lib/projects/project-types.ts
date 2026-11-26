import type { EnquiryProjectInterest, ProjectStatus } from '@annya/shared';

export type ProjectSortOption = 'featured' | 'alphabetical' | 'newest';

export interface ProjectMediaAsset {
  id: string;
  projectId: string;
  kind: 'image' | 'video';
  src: string;
  alt: string;
  caption?: string;
  aspectRatio?: '16:9' | '16:10' | '4:3';
  isPrimary?: boolean;
  sortOrder: number;
}

export interface ProjectSpecificationItem {
  label: string;
  value: string;
}

export interface ProjectRecord {
  id: string;
  slug: string;
  name: string;
  tagline?: string;
  shortDescription: string;
  description: string;
  location: string;
  addressLine?: string;
  category: string;
  status?: ProjectStatus;
  coverImage: ProjectMediaAsset | null;
  galleryImages: readonly ProjectMediaAsset[];
  videos?: readonly ProjectMediaAsset[];
  featured: boolean;
  displayOrder: number;
  published: boolean;
  highlights?: readonly string[];
  specifications?: readonly ProjectSpecificationItem[];
  keywords: readonly string[];
  enquiryInterest: EnquiryProjectInterest;
  dedicatedRoute?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface FeaturedFlagshipBannerData {
  slug: 'dankuni-smart-city';
  label: string;
  name: string;
  location: string;
  description: string;
  highlights: readonly string[];
  ctaLabel: string;
  href: string;
  backgroundImageSrc: string;
  backgroundImageAlt: string;
}

export interface ProjectFilterState {
  search: string;
  category: string;
  location: string;
  status: string;
  sort: ProjectSortOption;
}

export interface ProjectFacetOption {
  value: string;
  label: string;
  count: number;
}

export interface ProjectFacets {
  categories: readonly ProjectFacetOption[];
  locations: readonly ProjectFacetOption[];
  statuses: readonly ProjectFacetOption[];
}

export interface ProjectSortChoice {
  value: ProjectSortOption;
  label: string;
}

export interface PaginatedProjectsResult {
  items: readonly ProjectRecord[];
  totalCount: number;
  visibleCount: number;
  hasMore: boolean;
  remainingCount: number;
}

/**
 * Repository contract decoupling catalogue UI from the underlying data source.
 * Currently backed by verified local records; designed to swap cleanly to
 * Express / Supabase PostgreSQL + Prisma without UI rewrites.
 */
export interface ProjectRepository {
  getFeaturedFlagship(): Promise<FeaturedFlagshipBannerData>;
  listPublishedProjects(): Promise<readonly ProjectRecord[]>;
  getProjectBySlug(slug: string): Promise<ProjectRecord | null>;
  listProjectSlugs(): Promise<readonly string[]>;
}
