'use client';

import { useMemo, useState } from 'react';
import {
  DEFAULT_PROJECTS_PAGE_SIZE,
  INITIAL_PROJECT_FILTERS,
  deriveProjectFacets,
  filterAndSortProjects,
  getAvailableSortOptions,
  paginateProjects,
} from '@/lib/projects/project-filters';
import type { ProjectFilterState, ProjectRecord } from '@/lib/projects/project-types';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { ProjectsFilters } from './ProjectsFilters';
import { ProjectsGrid } from './ProjectsGrid';
import { ProjectsPagination } from './ProjectsPagination';

export interface ProjectsCatalogueClientProps {
  projects: readonly ProjectRecord[];
}

export function ProjectsCatalogueClient({ projects }: ProjectsCatalogueClientProps) {
  const [filters, setFilters] = useState<ProjectFilterState>(INITIAL_PROJECT_FILTERS);
  const [visibleLimit, setVisibleLimit] = useState<number>(DEFAULT_PROJECTS_PAGE_SIZE);

  const facets = useMemo(() => deriveProjectFacets(projects), [projects]);
  const sortOptions = useMemo(() => getAvailableSortOptions(projects), [projects]);

  const filteredProjects = useMemo(
    () => filterAndSortProjects(projects, filters),
    [projects, filters],
  );

  const paginated = useMemo(
    () => paginateProjects(filteredProjects, visibleLimit),
    [filteredProjects, visibleLimit],
  );

  const handleFiltersChange = (nextFilters: ProjectFilterState) => {
    setFilters(nextFilters);
    setVisibleLimit(DEFAULT_PROJECTS_PAGE_SIZE);
  };

  const handleResetFilters = () => {
    setFilters(INITIAL_PROJECT_FILTERS);
    setVisibleLimit(DEFAULT_PROJECTS_PAGE_SIZE);
  };

  const handleLoadMore = () => {
    setVisibleLimit((prev) => prev + DEFAULT_PROJECTS_PAGE_SIZE);
  };

  return (
    <Section spacing="spacious" surface="canvas" aria-label="Regional project catalogue">
      <Container>
        <div className="flex flex-col gap-8">
          <ProjectsFilters
            filters={filters}
            facets={facets}
            sortOptions={sortOptions}
            matchingCount={paginated.totalCount}
            totalCount={projects.length}
            onChange={handleFiltersChange}
            onReset={handleResetFilters}
          />

          <ProjectsGrid
            projects={paginated.items}
            onResetFilters={handleResetFilters}
          />

          <ProjectsPagination
            visibleCount={paginated.visibleCount}
            totalCount={paginated.totalCount}
            hasMore={paginated.hasMore}
            remainingCount={paginated.remainingCount}
            pageSize={DEFAULT_PROJECTS_PAGE_SIZE}
            onLoadMore={handleLoadMore}
          />
        </div>
      </Container>
    </Section>
  );
}
