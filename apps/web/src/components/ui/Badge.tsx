import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';
import type { BadgeTone } from '@/types/ui';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  icon?: ReactNode;
  children: ReactNode;
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral:
    'bg-[var(--bg-surface-subtle)] text-[var(--text-secondary)] border-[var(--border-subtle)]',
  navy:
    'bg-[var(--brand-navy-subtle)] text-[var(--brand-navy-text)] border-[var(--status-info-border)]',
  green:
    'bg-[var(--brand-green-subtle)] text-[var(--brand-green-text)] border-[var(--status-success-border)]',
  success:
    'bg-[var(--status-success-bg)] text-[var(--status-success)] border-[var(--status-success-border)]',
  warning:
    'bg-[var(--status-warning-bg)] text-[var(--status-warning)] border-[var(--status-warning-border)]',
  error:
    'bg-[var(--status-error-bg)] text-[var(--status-error)] border-[var(--status-error-border)]',
  info:
    'bg-[var(--status-info-bg)] text-[var(--status-info)] border-[var(--status-info-border)]',
};

export function Badge({
  tone = 'neutral',
  icon,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-2.5 py-1',
        'font-sans text-[length:var(--text-caption)] font-medium leading-none whitespace-nowrap shrink-0',
        TONE_CLASSES[tone],
        className,
      )}
      {...props}
    >
      {icon && <span className="shrink-0 inline-flex">{icon}</span>}
      <span>{children}</span>
    </span>
  );
}
