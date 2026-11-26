import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface GridProps extends HTMLAttributes<HTMLDivElement> {
  cols?: 1 | 2 | 3 | 4;
  gap?: 'sm' | 'md' | 'lg';
  children: ReactNode;
}

const COL_CLASSES: Record<NonNullable<GridProps['cols']>, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 md:grid-cols-2',
  3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
};

const GAP_CLASSES: Record<NonNullable<GridProps['gap']>, string> = {
  sm: 'gap-4',
  md: 'gap-6',
  lg: 'gap-8',
};

export function Grid({
  cols = 3,
  gap = 'md',
  className,
  children,
  ...props
}: GridProps) {
  return (
    <div
      className={cn('grid', COL_CLASSES[cols], GAP_CLASSES[gap], className)}
      {...props}
    >
      {children}
    </div>
  );
}

export interface StackProps extends HTMLAttributes<HTMLDivElement> {
  gap?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  children: ReactNode;
}

const STACK_GAP: Record<NonNullable<StackProps['gap']>, string> = {
  xs: 'gap-2',
  sm: 'gap-3',
  md: 'gap-5',
  lg: 'gap-8',
  xl: 'gap-12',
};

export function Stack({ gap = 'md', className, children, ...props }: StackProps) {
  return (
    <div className={cn('flex flex-col', STACK_GAP[gap], className)} {...props}>
      {children}
    </div>
  );
}

export interface ClusterProps extends HTMLAttributes<HTMLDivElement> {
  gap?: 'xs' | 'sm' | 'md' | 'lg';
  align?: 'start' | 'center' | 'end' | 'stretch';
  justify?: 'start' | 'center' | 'between' | 'end';
  children: ReactNode;
}

const ALIGN_CLASSES = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  stretch: 'items-stretch',
};

const JUSTIFY_CLASSES = {
  start: 'justify-start',
  center: 'justify-center',
  between: 'justify-between',
  end: 'justify-end',
};

export function Cluster({
  gap = 'sm',
  align = 'center',
  justify = 'start',
  className,
  children,
  ...props
}: ClusterProps) {
  return (
    <div
      className={cn(
        'flex flex-wrap',
        STACK_GAP[gap],
        ALIGN_CLASSES[align],
        JUSTIFY_CLASSES[justify],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
