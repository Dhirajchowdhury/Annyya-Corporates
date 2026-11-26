'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Building2, Check, MapPin } from 'lucide-react';
import { PROJECT_STATUS_LABELS } from '@/lib/projects/project-filters';
import type { ProjectRecord } from '@/lib/projects/project-types';
import { Heading, Text } from '@/components/ui/Typography';

export interface ProjectCardProps {
  project: ProjectRecord;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const verifiedStatusLabel = project.status ? PROJECT_STATUS_LABELS[project.status] : null;
  const visibleHighlights = project.highlights?.slice(0, 2) ?? [];

  return (
    <article className="projects-reveal-item group flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-[border-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-card)]">
      {/* 16:10 Architectural Media Slot (real photo if supplied, clean blueprint placeholder otherwise) */}
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`View ${project.name}`}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)]"
      >
        {project.coverImage ? (
          <Image
            src={project.coverImage.src}
            alt={project.coverImage.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            referrerPolicy="no-referrer"
            className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[var(--bg-surface-subtle)] via-[var(--bg-canvas)] to-[var(--brand-navy-subtle)] p-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  'radial-gradient(var(--border-strong) 1px, transparent 1px)',
                backgroundSize: '18px 18px',
              }}
            />
            <div className="relative z-10 flex items-center justify-between gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--brand-navy-text)]">
                <Building2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-[length:var(--text-caption)] font-medium text-[var(--text-muted)]">
                Site photography pending
              </span>
            </div>

            <div className="relative z-10 space-y-0.5">
              <p className="font-display text-[length:var(--text-body-sm)] font-semibold text-[var(--text-primary)]">
                {project.name}
              </p>
              <p className="text-[length:var(--text-caption)] text-[var(--text-muted)]">
                {project.location}
              </p>
            </div>
          </div>
        )}
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between gap-5 p-6">
        <div className="space-y-3">
          {/* Unboxed Metadata Line (Zero-Pill Discipline) */}
          <div className="flex min-h-[2.25rem] flex-wrap content-start items-center gap-x-2 gap-y-1 text-[length:var(--text-caption)] font-medium text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1 text-[var(--brand-navy-text)]">
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{project.location}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            {verifiedStatusLabel && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[var(--brand-green-text)]">{verifiedStatusLabel}</span>
              </>
            )}
          </div>

          <Heading level="h3" className="text-[length:var(--text-h3)] leading-snug">
            <Link
              href={`/projects/${project.slug}`}
              className="hover:text-[var(--brand-navy-text)] transition-colors"
            >
              {project.name}
            </Link>
          </Heading>

          <Text variant="small" tone="secondary" className="line-clamp-3 leading-relaxed">
            {project.shortDescription}
          </Text>

          {visibleHighlights.length > 0 && (
            <ul className="space-y-1.5 border-t border-[var(--border-subtle)] pt-3">
              {visibleHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-[length:var(--text-caption)] leading-relaxed text-[var(--text-secondary)]"
                >
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--brand-green-text)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-[var(--border-subtle)] pt-4">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex min-h-[44px] w-full items-center justify-between rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2.5 text-[length:var(--text-body-sm)] font-medium text-[var(--text-primary)] hover:bg-[var(--state-hover-bg)] hover:border-[var(--brand-navy)] transition-colors whitespace-nowrap"
          >
            <span>View Project</span>
            <ArrowRight className="h-4 w-4 text-[var(--brand-navy-text)]" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
