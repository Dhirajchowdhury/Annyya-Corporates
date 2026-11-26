import type { LabelHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
  children: ReactNode;
}

export function Label({
  required = false,
  className,
  children,
  ...props
}: LabelProps) {
  return (
    <label
      className={cn(
        'inline-flex items-center gap-1 font-sans text-[length:var(--text-label)] font-medium text-[var(--text-primary)]',
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      {required && (
        <span className="text-[var(--status-error)]" aria-hidden="true">
          *
        </span>
      )}
    </label>
  );
}
