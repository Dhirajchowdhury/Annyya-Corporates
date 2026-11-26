import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export function Skeleton({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'animate-pulse rounded-[var(--radius-sm)] bg-[var(--bg-surface-subtle)]',
        className,
      )}
      {...props}
    />
  );
}

export function ProjectCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
    >
      <Skeleton className="aspect-[16/10] w-full rounded-none" />
      <div className="p-6 space-y-3">
        <Skeleton className="h-3.5 w-2/3" />
        <Skeleton className="h-6 w-4/5" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between">
          <Skeleton className="h-3.5 w-28" />
          <Skeleton className="h-4 w-24" />
        </div>
      </div>
    </div>
  );
}
