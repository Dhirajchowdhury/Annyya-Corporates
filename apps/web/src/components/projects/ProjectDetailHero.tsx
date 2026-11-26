'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Building2, Check, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { PROJECT_STATUS_LABELS } from '@/lib/projects/project-filters';
import type { ProjectRecord } from '@/lib/projects/project-types';
import { MOTION_TRANSITION } from '@/lib/motion';
import { Container } from '@/components/layout/Container';
import { Heading, Text } from '@/components/ui/Typography';

export interface ProjectDetailHeroProps {
  project: ProjectRecord;
}

export function ProjectDetailHero({ project }: ProjectDetailHeroProps) {
  const verifiedStatusLabel = project.status ? PROJECT_STATUS_LABELS[project.status] : null;

  return (
    <section
      aria-labelledby="project-detail-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-10 sm:py-14 lg:py-16"
    >
      <Container>
        <div className="mb-8">
          <Link
            href="/projects"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-[length:var(--text-body-sm)] font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--state-hover-bg)] transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4 text-[var(--brand-navy-text)]" aria-hidden="true" />
            <span>Back to All Projects</span>
          </Link>
        </div>

        <motion.div
          initial={{ y: 10 }}
          animate={{ y: 0 }}
          transition={MOTION_TRANSITION.standard}
          className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left Column: Verified Project Narrative */}
          <div className="flex flex-col justify-between gap-7 lg:col-span-7">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[length:var(--text-label)] font-medium">
                <span className="text-[var(--brand-green-text)]">{project.category}</span>
                <span aria-hidden="true" className="text-[var(--text-muted)]">
                  ·
                </span>
                <span className="text-[var(--brand-navy-text)]">{project.location}</span>
                {verifiedStatusLabel && (
                  <>
                    <span aria-hidden="true" className="text-[var(--text-muted)]">
                      ·
                    </span>
                    <span className="text-[var(--text-secondary)]">{verifiedStatusLabel}</span>
                  </>
                )}
              </div>

              <Heading id="project-detail-heading" level="h1" className="max-w-2xl">
                {project.name}
              </Heading>

              {project.tagline && (
                <p className="font-display text-[length:var(--text-h4)] font-medium text-[var(--text-secondary)]">
                  {project.tagline}
                </p>
              )}

              <Text variant="lead" tone="secondary" className="max-w-2xl">
                {project.description}
              </Text>

              {project.addressLine && (
                <div className="flex items-start gap-2.5 pt-1 text-[length:var(--text-body-sm)] text-[var(--text-primary)]">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-green-text)]"
                    aria-hidden="true"
                  />
                  <span>{project.addressLine}</span>
                </div>
              )}
            </div>

            {project.specifications && project.specifications.length > 0 && (
              <dl className="grid grid-cols-1 sm:grid-cols-2 border-y border-[var(--border-subtle)] divide-y sm:divide-y-0 sm:gap-px bg-[var(--border-subtle)]">
                {project.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex flex-col gap-1 bg-[var(--bg-canvas)] py-4 sm:p-4"
                  >
                    <dt className="text-[length:var(--text-caption)] font-medium text-[var(--text-muted)]">
                      {spec.label}
                    </dt>
                    <dd className="font-display text-[length:var(--text-body)] font-semibold text-[var(--text-primary)] tabular-nums">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            {project.highlights && project.highlights.length > 0 && (
              <ul className="space-y-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[length:var(--text-body-sm)] text-[var(--text-secondary)]"
                  >
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--brand-green-text)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#project-enquiry"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--brand-navy)] px-6 py-3 text-[length:var(--text-body-sm)] font-medium text-[var(--text-on-navy)] hover:bg-[var(--brand-navy-hover)] transition-colors whitespace-nowrap"
              >
                <span>Enquire About This Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <Link
                href="/projects/dankuni-smart-city"
                className="inline-flex min-h-[48px] items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-[length:var(--text-body-sm)] font-medium text-[var(--text-primary)] hover:bg-[var(--state-hover-bg)] transition-colors whitespace-nowrap"
              >
                View Flagship: Dankuni Smart City
              </Link>
            </div>
          </div>

          {/* Right Column: Project Media or Honest Pending-Media Frame */}
          <div className="flex flex-col lg:col-span-5">
            <div className="relative flex-1 overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] min-h-[300px] sm:min-h-[380px] lg:min-h-full shadow-[var(--shadow-card)]">
              {project.coverImage ? (
                <>
                  <Image
                    src={project.coverImage.src}
                    alt={project.coverImage.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#08101C]/90 via-[#08101C]/45 to-transparent p-6">
                    <p className="text-[length:var(--text-caption)] font-medium text-[#A8DF6E]">
                      {project.location}
                    </p>
                    <p className="mt-1 font-display text-[length:var(--text-h4)] font-medium text-white">
                      {project.coverImage.caption || project.name}
                    </p>
                  </div>
                </>
              ) : (
                <div className="relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden bg-gradient-to-br from-[var(--bg-surface-subtle)] via-[var(--bg-surface)] to-[var(--brand-navy-subtle)] p-7 sm:p-8">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-45"
                    style={{
                      backgroundImage:
                        'radial-gradient(var(--border-strong) 1px, transparent 1px)',
                      backgroundSize: '20px 20px',
                    }}
                  />
                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--brand-navy-text)]">
                      <Building2 className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="text-[length:var(--text-caption)] font-medium text-[var(--text-muted)]">
                      Official photography pending
                    </span>
                  </div>

                  <div className="relative z-10 space-y-2 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/90 p-5 backdrop-blur-sm">
                    <p className="font-display text-[length:var(--text-h4)] font-semibold text-[var(--text-primary)]">
                      {project.name}
                    </p>
                    <p className="text-[length:var(--text-body-sm)] leading-relaxed text-[var(--text-secondary)]">
                      Verified site photographs for this development have not yet been supplied
                      for web publication. Request current site visuals directly via the enquiry
                      form below.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
