import type { ProjectStatus } from '@annya/shared';
import type {
  PaginatedProjectsResult,
  ProjectFacetOption,
  ProjectFacets,
  ProjectFilterState,
  ProjectRecord,
  ProjectSortChoice,
} from './project-types';

export const DEFAULT_PROJECTS_PAGE_SIZE = 6;

export const INITIAL_PROJECT_FILTERS: ProjectFilterState = {
  search: '',
  category: 'all',
  location: 'all',
  status: 'all',
  sort: 'featured',
};

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  UPCOMING: 'Upcoming',
  ONGOING: 'Ongoing',
  READY_TO_MOVE: 'Ready to Move',
  COMPLETED: 'Completed',
};

export function hasVerifiedProjectDates(projects: readonly ProjectRecord[]): boolean {
  return projects.some((project) => {
    if (!project.createdAt) return false;
    return !Number.isNaN(Date.parse(project.createdAt));
  });
}

/**
 * Exposes only sorting options backed by verified fields in the active dataset.
 */
export function getAvailableSortOptions(
  projects: readonly ProjectRecord[],
): readonly ProjectSortChoice[] {
  const options: ProjectSortChoice[] = [
    { value: 'featured', label: 'Featured' },
    { value: 'alphabetical', label: 'Alphabetical (A–Z)' },
  ];

  if (hasVerifiedProjectDates(projects)) {
    options.splice(1, 0, { value: 'newest', label: 'Newest' });
  }

  return options;
}

/**
 * Dynamically extracts category, location, and verified status facets from actual
 * project records so no invented categories or statuses appear in the UI.
 */
export function deriveProjectFacets(projects: readonly ProjectRecord[]): ProjectFacets {
  const categoryCounts = new Map<string, number>();
  const locationCounts = new Map<string, number>();
  const statusCounts = new Map<ProjectStatus, number>();

  for (const project of projects) {
    categoryCounts.set(project.category, (categoryCounts.get(project.category) ?? 0) + 1);
    locationCounts.set(project.location, (locationCounts.get(project.location) ?? 0) + 1);
    if (project.status) {
      statusCounts.set(project.status, (statusCounts.get(project.status) ?? 0) + 1);
    }
  }

  const categories: ProjectFacetOption[] = Array.from(categoryCounts.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([value, count]) => ({ value, label: value, count }));

  const locations: ProjectFacetOption[] = Array.from(locationCounts.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([value, count]) => ({ value, label: value, count }));

  const statuses: ProjectFacetOption[] = Array.from(statusCounts.entries()).map(
    ([value, count]) => ({
      value,
      label: PROJECT_STATUS_LABELS[value],
      count,
    }),
  );

  return {
    categories,
    locations,
    statuses,
  };
}

export function countActiveFilters(filters: ProjectFilterState): number {
  let count = 0;
  if (filters.search.trim().length > 0) count += 1;
  if (filters.category !== 'all') count += 1;
  if (filters.location !== 'all') count += 1;
  if (filters.status !== 'all') count += 1;
  return count;
}

export function filterAndSortProjects(
  projects: readonly ProjectRecord[],
  filters: ProjectFilterState,
): readonly ProjectRecord[] {
  const normalizedQuery = filters.search.trim().toLowerCase();

  const filtered = projects.filter((project) => {
    if (!project.published) return false;

    if (filters.category !== 'all' && project.category !== filters.category) {
      return false;
    }

    if (filters.location !== 'all' && project.location !== filters.location) {
      return false;
    }

    if (filters.status !== 'all' && project.status !== filters.status) {
      return false;
    }

    if (normalizedQuery.length > 0) {
      const searchableParts = [
        project.name,
        project.location,
        project.addressLine ?? '',
        project.category,
        project.shortDescription,
        project.description,
        project.status ? PROJECT_STATUS_LABELS[project.status] : '',
        ...project.keywords,
      ];
      const combined = searchableParts.join(' ').toLowerCase();
      if (!combined.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });

  const sorted = [...filtered];

  if (filters.sort === 'alphabetical') {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
    return sorted;
  }

  if (filters.sort === 'newest' && hasVerifiedProjectDates(projects)) {
    sorted.sort((a, b) => {
      const aTime = a.createdAt ? Date.parse(a.createdAt) : 0;
      const bTime = b.createdAt ? Date.parse(b.createdAt) : 0;
      if (bTime !== aTime) return bTime - aTime;
      return a.displayOrder - b.displayOrder;
    });
    return sorted;
  }

  // Default: Featured first, then displayOrder ascending
  sorted.sort((a, b) => {
    if (a.featured !== b.featured) {
      return a.featured ? -1 : 1;
    }
    if (a.displayOrder !== b.displayOrder) {
      return a.displayOrder - b.displayOrder;
    }
    return a.name.localeCompare(b.name);
  });

  return sorted;
}

export function paginateProjects(
  projects: readonly ProjectRecord[],
  visibleCount: number = DEFAULT_PROJECTS_PAGE_SIZE,
): PaginatedProjectsResult {
  const safeCount = Math.max(1, visibleCount);
  const items = projects.slice(0, safeCount);
  const remainingCount = Math.max(0, projects.length - items.length);

  return {
    items,
    totalCount: projects.length,
    visibleCount: items.length,
    hasMore: remainingCount > 0,
    remainingCount,
  };
}
