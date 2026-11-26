'use client';

import type { HTMLAttributes, ReactNode } from 'react';
import { ArrowUpRight, Building2, Image as ImageIcon } from 'lucide-react';
import type { ProjectCardData } from '@annya/shared';
import { cn } from '@/lib/cn';
import { Badge } from './Badge';
import { Heading, Text } from './Typography';

export interface ContentCardProps extends HTMLAttributes<HTMLDivElement> {
  elevated?: boolean;
  interactive?: boolean;
  children: ReactNode;
}

export function ContentCard({
  elevated = false,
  interactive = false,
  className,
  children,
  ...props
}: ContentCardProps) {
  return (
    <div
      className={cn(
        'rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6',
        elevated && 'shadow-[var(--shadow-card)]',
        interactive &&
          'transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-card)]',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export interface ProjectCardFoundationProps {
  project: ProjectCardData;
  onSelect?: (project: ProjectCardData) => void;
  className?: string;
}

const STATUS_LABEL: Record<ProjectCardData['status'], string> = {
  UPCOMING: 'Upcoming',
  ONGOING: 'Ongoing',
  READY_TO_MOVE: 'Ready to Move',
  COMPLETED: 'Completed',
};

export function ProjectCardFoundation({
  project,
  onSelect,
  className,
}: ProjectCardFoundationProps) {
  return (
    <article
      className={cn(
        'group flex flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface)]',
        'transition-[border-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]',
        'hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-card)]',
        className,
      )}
    >
      {/* 16:10 Media Slot ready for local static assets (/assets/...) */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-surface-subtle)] border-b border-[var(--border-subtle)]">
        {project.coverImageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.coverImageUrl}
            alt={project.coverImageAlt || project.title}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-6 text-center bg-gradient-to-br from-[var(--bg-surface-subtle)] to-[var(--bg-canvas)]">
            <Building2 className="h-7 w-7 text-[var(--brand-navy-text)] opacity-75" aria-hidden="true" />
            <Text variant="caption" tone="muted">
              Project media slot (/assets/)
            </Text>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4 p-6">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5 text-[length:var(--text-caption)] text-[var(--text-muted)]">
              <span>{project.locationLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{project.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{STATUS_LABEL[project.status]}</span>
            </div>
            {project.isFlagship && <Badge tone="green">Flagship</Badge>}
          </div>

          <Heading level="h3" className="text-[var(--text-primary)]">
            {project.title}
          </Heading>

          <Text variant="small" tone="secondary" className="line-clamp-3">
            {project.summary}
          </Text>
        </div>

        <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between">
          <Text variant="caption" tone="muted" tabular>
            /projects/{project.slug}
          </Text>
          {onSelect ? (
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-1 text-[length:var(--text-body-sm)] font-medium text-[var(--brand-navy-text)] hover:underline cursor-pointer min-h-[40px] px-1 whitespace-nowrap"
            >
              <span>Inspect Template</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <span className="inline-flex items-center gap-1 text-[length:var(--text-body-sm)] font-medium text-[var(--brand-navy-text)] whitespace-nowrap">
              <span>View Details</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export interface ImageCardProps {
  src?: string | null;
  alt: string;
  title: string;
  caption?: string;
  aspect?: '16/9' | '4/3' | '1/1';
  className?: string;
}

const ASPECT_CLASSES = {
  '16/9': 'aspect-video',
  '4/3': 'aspect-[4/3]',
  '1/1': 'aspect-square',
};

export function ImageCard({
  src,
  alt,
  title,
  caption,
  aspect = '4/3',
  className,
}: ImageCardProps) {
  return (
    <figure
      className={cn(
        'overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface)]',
        className,
      )}
    >
      <div
        className={cn(
          'relative w-full overflow-hidden bg-[var(--bg-surface-subtle)] border-b border-[var(--border-subtle)]',
          ASPECT_CLASSES[aspect],
        )}
      >
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center bg-gradient-to-br from-[var(--bg-surface-subtle)] to-[var(--bg-canvas)]">
            <ImageIcon className="h-6 w-6 text-[var(--text-muted)]" aria-hidden="true" />
            <Text variant="caption" tone="muted">
              Verified media frame ({aspect})
            </Text>
          </div>
        )}
      </div>
      <figcaption className="p-5 flex flex-col gap-1">
        <Heading level="h4">{title}</Heading>
        {caption && (
          <Text variant="small" tone="muted">
            {caption}
          </Text>
        )}
      </figcaption>
    </figure>
  );
}

export interface InfoCardProps {
  icon?: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}

export function InfoCard({
  icon,
  title,
  description,
  action,
  className,
}: InfoCardProps) {
  return (
    <ContentCard className={cn('flex flex-col justify-between gap-4', className)}>
      <div className="flex flex-col gap-3">
        {icon && (
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-[var(--brand-navy-subtle)] text-[var(--brand-navy-text)]">
            {icon}
          </div>
        )}
        <Heading level="h4">{title}</Heading>
        <Text variant="small" tone="secondary">
          {description}
        </Text>
      </div>
      {action && <div className="pt-2">{action}</div>}
    </ContentCard>
  );
}
