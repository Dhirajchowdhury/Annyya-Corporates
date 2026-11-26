import type { ReactNode } from 'react';
import { FolderSearch } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Heading, Text } from './Typography';

export interface EmptyStateProps {
  title: string;
  description: string;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({
  title,
  description,
  icon,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-3 rounded-[var(--radius-lg)] border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-12 text-center',
        className,
      )}
    >
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-md)] bg-[var(--bg-surface-subtle)] text-[var(--text-muted)]">
        {icon ?? <FolderSearch className="h-6 w-6" aria-hidden="true" />}
      </div>
      <div className="max-w-md space-y-1.5">
        <Heading level="h4">{title}</Heading>
        <Text variant="small" tone="muted">
          {description}
        </Text>
      </div>
      {action && <div className="pt-2">{action}</div>}
    </div>
  );
}
