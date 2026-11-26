import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Text } from './Typography';

export interface LoadingStateProps {
  label?: string;
  compact?: boolean;
  className?: string;
}

export function LoadingState({
  label = 'Loading content...',
  compact = false,
  className,
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'flex items-center justify-center gap-3 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface)]',
        compact ? 'px-4 py-3' : 'px-6 py-10 flex-col text-center',
        className,
      )}
    >
      <Loader2
        className="h-5 w-5 animate-spin text-[var(--brand-navy-text)] shrink-0"
        aria-hidden="true"
      />
      <Text variant="small" tone="secondary">
        {label}
      </Text>
    </div>
  );
}
