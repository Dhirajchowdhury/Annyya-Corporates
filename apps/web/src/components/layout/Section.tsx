import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';
import type { SectionSpacing, SectionSurface } from '@/types/ui';

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  spacing?: SectionSpacing;
  surface?: SectionSurface;
  children: ReactNode;
}

const SPACING_CLASSES: Record<SectionSpacing, string> = {
  compact: 'py-10 sm:py-12',
  default: 'py-14 sm:py-20',
  spacious: 'py-20 sm:py-28',
};

const SURFACE_CLASSES: Record<SectionSurface, string> = {
  canvas: 'bg-[var(--bg-canvas)] text-[var(--text-primary)]',
  surface: 'bg-[var(--bg-surface)] text-[var(--text-primary)]',
  subtle: 'bg-[var(--bg-surface-subtle)] text-[var(--text-primary)]',
  contrast: 'bg-[var(--bg-surface-contrast)] text-[var(--text-inverse)]',
};

export function Section({
  spacing = 'default',
  surface = 'canvas',
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        'w-full',
        SPACING_CLASSES[spacing],
        SURFACE_CLASSES[surface],
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}
