'use client';

import { RotateCcw, SearchX } from 'lucide-react';
import { motion } from 'motion/react';
import type { ProjectRecord } from '@/lib/projects/project-types';
import { MOTION_TRANSITION } from '@/lib/motion';
import { Button } from '@/components/ui/Button';
import { Heading, Text } from '@/components/ui/Typography';
import { ProjectCard } from './ProjectCard';

export interface ProjectsGridProps {
  projects: readonly ProjectRecord[];
  onResetFilters: () => void;
}

export function ProjectsGrid({ projects, onResetFilters }: ProjectsGridProps) {
  if (projects.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={MOTION_TRANSITION.micro}
        className="flex flex-col items-center justify-center rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-14 text-center"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--brand-navy-subtle)] text-[var(--brand-navy-text)]">
          <SearchX className="h-6 w-6" aria-hidden="true" />
        </div>

        <Heading level="h3" className="mt-4">
          No Matching Developments Found
        </Heading>

        <Text variant="small" tone="secondary" className="mt-2 max-w-md">
          No regional projects match your current search query and active filters. Reset the
          filters below to explore all verified Annya Corporate &amp; Nijashree Awas listings.
        </Text>

        <div className="mt-6">
          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={onResetFilters}
            leftIcon={<RotateCcw className="h-4 w-4" aria-hidden="true" />}
          >
            Clear All Filters
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      layout="position"
      transition={MOTION_TRANSITION.micro}
      className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8"
    >
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </motion.div>
  );
}
