'use client';

import { motion } from 'motion/react';
import { MOTION_TRANSITION } from '@/lib/motion';
import { Container } from '@/components/layout/Container';
import { Heading, Text } from '@/components/ui/Typography';

export interface ProjectsIntroductionProps {
  totalProjects: number;
  locationCount: number;
  categoryCount: number;
}

export function ProjectsIntroduction({
  totalProjects,
  locationCount,
  categoryCount,
}: ProjectsIntroductionProps) {
  return (
    <section
      aria-labelledby="projects-intro-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-12 sm:py-16"
    >
      <Container>
        <motion.div
          initial={{ y: 8 }}
          animate={{ y: 0 }}
          transition={MOTION_TRANSITION.standard}
          className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12"
        >
          <div className="space-y-3 lg:col-span-8">
            <p className="text-[length:var(--text-label)] font-medium text-[var(--brand-green-text)]">
              01. Regional Portfolio · Nijashree Awas
            </p>
            <Heading id="projects-intro-heading" level="h2" className="max-w-2xl">
              Discover Our Developments
            </Heading>
            <Text variant="lead" tone="secondary" className="max-w-3xl">
              Alongside our flagship plotted township at Dankuni Smart City, Annya Corporate Pvt.
              Ltd. and its real-estate wing Nijashree Awas oversee residential apartment
              communities and mixed-use buildings across Hooghly’s primary urban corridors.
            </Text>
            <Text variant="small" tone="muted" className="max-w-3xl">
              Every listing below reflects verified project information available today and is
              structured on our scalable catalogue architecture ahead of full database publishing
              across our 25+ regional developments.
            </Text>
          </div>

          <dl className="grid grid-cols-3 gap-4 border-t border-[var(--border-subtle)] pt-5 lg:col-span-4 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
            <div>
              <dt className="text-[length:var(--text-caption)] text-[var(--text-muted)]">
                Published Now
              </dt>
              <dd className="mt-1 font-display text-[length:var(--text-h2)] font-semibold text-[var(--text-primary)] tabular-nums">
                {totalProjects}
              </dd>
            </div>
            <div>
              <dt className="text-[length:var(--text-caption)] text-[var(--text-muted)]">
                Locations
              </dt>
              <dd className="mt-1 font-display text-[length:var(--text-h2)] font-semibold text-[var(--text-primary)] tabular-nums">
                {locationCount}
              </dd>
            </div>
            <div>
              <dt className="text-[length:var(--text-caption)] text-[var(--text-muted)]">
                Categories
              </dt>
              <dd className="mt-1 font-display text-[length:var(--text-h2)] font-semibold text-[var(--text-primary)] tabular-nums">
                {categoryCount}
              </dd>
            </div>
          </dl>
        </motion.div>
      </Container>
    </section>
  );
}
