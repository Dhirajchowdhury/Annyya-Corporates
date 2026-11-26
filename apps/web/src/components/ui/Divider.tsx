import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export interface DividerProps extends HTMLAttributes<HTMLHRElement> {
  orientation?: 'horizontal' | 'vertical';
}

export function Divider({
  orientation = 'horizontal',
  className,
  ...props
}: DividerProps) {
  if (orientation === 'vertical') {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        className={cn('w-px self-stretch bg-[var(--border-subtle)]', className)}
        {...props}
      />
    );
  }

  return (
    <hr
      className={cn('h-px w-full border-0 bg-[var(--border-subtle)]', className)}
      {...props}
    />
  );
}
