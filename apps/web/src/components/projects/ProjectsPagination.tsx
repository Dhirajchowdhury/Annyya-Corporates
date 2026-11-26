'use client';

import { ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export interface ProjectsPaginationProps {
  visibleCount: number;
  totalCount: number;
  hasMore: boolean;
  remainingCount: number;
  pageSize: number;
  onLoadMore: () => void;
}

export function ProjectsPagination({
  visibleCount,
  totalCount,
  hasMore,
  remainingCount,
  pageSize,
  onLoadMore,
}: ProjectsPaginationProps) {
  if (totalCount === 0) {
    return null;
  }

  const nextBatch = Math.min(pageSize, remainingCount);
  const progressPercent = Math.round((visibleCount / totalCount) * 100);

  return (
    <div className="flex flex-col items-center gap-4 border-t border-[var(--border-subtle)] pt-8 text-center">
      <div className="flex flex-col items-center gap-2">
        <p className="text-[length:var(--text-body-sm)] text-[var(--text-secondary)] tabular-nums">
          Displayed <strong className="font-semibold text-[var(--text-primary)]">{visibleCount}</strong>{' '}
          of <strong className="font-semibold text-[var(--text-primary)]">{totalCount}</strong>{' '}
          matching {totalCount === 1 ? 'project' : 'projects'}
        </p>

        <div
          className="h-1.5 w-48 overflow-hidden rounded-full bg-[var(--bg-surface-subtle)]"
          aria-hidden="true"
        >
          <div
            className="h-full rounded-full bg-[var(--brand-green)] transition-[width] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {hasMore ? (
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={onLoadMore}
          className="max-w-full"
          aria-label={`Load More Projects (${nextBatch} more available)`}
          rightIcon={<ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />}
        >
          Load More Projects (+{nextBatch})
        </Button>
      ) : (
        <p className="text-[length:var(--text-caption)] text-[var(--text-muted)]">
          All matching verified developments are currently shown.
        </p>
      )}
    </div>
  );
}
