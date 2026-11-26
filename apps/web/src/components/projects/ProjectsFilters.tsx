'use client';

import { useState } from 'react';
import { RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  countActiveFilters,
  type INITIAL_PROJECT_FILTERS,
} from '@/lib/projects/project-filters';
import type {
  ProjectFacets,
  ProjectFilterState,
  ProjectSortChoice,
  ProjectSortOption,
} from '@/lib/projects/project-types';
import { MOTION_TRANSITION } from '@/lib/motion';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { ProjectsSearch } from './ProjectsSearch';

export interface ProjectsFiltersProps {
  filters: ProjectFilterState;
  facets: ProjectFacets;
  sortOptions: readonly ProjectSortChoice[];
  matchingCount: number;
  totalCount: number;
  onChange: (next: ProjectFilterState) => void;
  onReset: () => void;
}

export function ProjectsFilters({
  filters,
  facets,
  sortOptions,
  matchingCount,
  totalCount,
  onChange,
  onReset,
}: ProjectsFiltersProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeCount = countActiveFilters(filters);

  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    ...facets.categories.map((cat) => ({
      value: cat.value,
      label: `${cat.label} (${cat.count})`,
    })),
  ];

  const locationOptions = [
    { value: 'all', label: 'All Locations' },
    ...facets.locations.map((loc) => ({
      value: loc.value,
      label: `${loc.label} (${loc.count})`,
    })),
  ];

  const statusOptions = [
    { value: 'all', label: 'All Verified Statuses' },
    ...facets.statuses.map((st) => ({
      value: st.value,
      label: `${st.label} (${st.count})`,
    })),
  ];

  const sortSelectOptions = sortOptions.map((opt) => ({
    value: opt.value,
    label: opt.label,
  }));

  const hasStatuses = facets.statuses.length > 0;

  const updateField = <K extends keyof typeof INITIAL_PROJECT_FILTERS>(
    key: K,
    value: ProjectFilterState[K],
  ) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <div className="space-y-4 rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-6 shadow-[var(--shadow-card)]">
      {/* Top Row: Search Bar + Mobile Filter Drawer Trigger */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex-1 min-w-0">
          <ProjectsSearch
            value={filters.search}
            onChange={(nextSearch) => updateField('search', nextSearch)}
          />
        </div>

        <div className="flex items-center justify-between gap-2 md:hidden">
          <Button
            type="button"
            variant="outline"
            size="md"
            aria-expanded={mobileOpen}
            aria-controls="mobile-project-filters-panel"
            onClick={() => setMobileOpen((prev) => !prev)}
            leftIcon={<SlidersHorizontal className="h-4 w-4" aria-hidden="true" />}
            className="flex-1 sm:flex-none"
          >
            <span>
              Filters{activeCount > 0 ? ` (${activeCount})` : ''}
            </span>
          </Button>

          {activeCount > 0 && (
            <Button
              type="button"
              variant="text"
              size="md"
              onClick={onReset}
              leftIcon={<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
            >
              <span>Clear All</span>
            </Button>
          )}
        </div>
      </div>

      {/* Desktop & Tablet Inline Filter Controls */}
      <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <Select
          label="Category"
          aria-label="Filter by category"
          value={filters.category}
          onChange={(e) => updateField('category', e.target.value)}
          options={categoryOptions}
        />

        <Select
          label="Location"
          aria-label="Filter by location"
          value={filters.location}
          onChange={(e) => updateField('location', e.target.value)}
          options={locationOptions}
        />

        {hasStatuses && (
          <Select
            label="Verified Status"
            aria-label="Filter by verified status"
            value={filters.status}
            onChange={(e) => updateField('status', e.target.value)}
            options={statusOptions}
          />
        )}

        <Select
          label="Sort By"
          aria-label="Sort projects"
          value={filters.sort}
          onChange={(e) => updateField('sort', e.target.value as ProjectSortOption)}
          options={sortSelectOptions}
        />
      </div>

      {/* Mobile Expandable Filter Panel */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            id="mobile-project-filters-panel"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={MOTION_TRANSITION.micro}
            className="grid grid-cols-1 gap-3.5 border-t border-[var(--border-subtle)] pt-4 md:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-[length:var(--text-body-sm)] font-semibold text-[var(--text-primary)]">
                Refine Developments
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close filter panel"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] text-[var(--text-muted)] hover:bg-[var(--state-hover-bg)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <Select
              label="Category"
              aria-label="Filter by category on mobile"
              value={filters.category}
              onChange={(e) => updateField('category', e.target.value)}
              options={categoryOptions}
            />

            <Select
              label="Location"
              aria-label="Filter by location on mobile"
              value={filters.location}
              onChange={(e) => updateField('location', e.target.value)}
              options={locationOptions}
            />

            {hasStatuses && (
              <Select
                label="Verified Status"
                aria-label="Filter by status on mobile"
                value={filters.status}
                onChange={(e) => updateField('status', e.target.value)}
                options={statusOptions}
              />
            )}

            <Select
              label="Sort By"
              aria-label="Sort projects on mobile"
              value={filters.sort}
              onChange={(e) => updateField('sort', e.target.value as ProjectSortOption)}
              options={sortSelectOptions}
            />

            <div className="flex items-center gap-3 pt-1">
              <Button
                type="button"
                variant="primary"
                size="md"
                onClick={() => setMobileOpen(false)}
                className="flex-1"
              >
                Show Results ({matchingCount})
              </Button>
              {activeCount > 0 && (
                <Button type="button" variant="outline" size="md" onClick={onReset}>
                  Clear All
                </Button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results Count + Desktop Clear All Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-3.5 text-[length:var(--text-body-sm)]">
        <p className="text-[var(--text-secondary)] tabular-nums" aria-live="polite">
          Showing <strong className="font-semibold text-[var(--text-primary)]">{matchingCount}</strong>{' '}
          of <strong className="font-semibold text-[var(--text-primary)]">{totalCount}</strong>{' '}
          verified {totalCount === 1 ? 'project' : 'projects'}
        </p>

        {activeCount > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="hidden md:inline-flex min-h-[36px] items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 py-1 text-[length:var(--text-caption)] font-medium text-[var(--brand-navy-text)] hover:bg-[var(--state-hover-bg)] transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear All Filters</span>
          </button>
        )}
      </div>
    </div>
  );
}
