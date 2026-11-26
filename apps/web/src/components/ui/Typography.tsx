import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4';

export interface DisplayHeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: 'h1' | 'h2';
  children: ReactNode;
}

export function DisplayHeading({
  as: Component = 'h1',
  className,
  children,
  ...props
}: DisplayHeadingProps) {
  return (
    <Component
      className={cn(
        'font-display font-semibold tracking-[-0.025em] leading-[1.08] text-[var(--text-primary)] [text-wrap:balance]',
        'text-[length:var(--text-display)]',
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  level?: HeadingLevel;
  children: ReactNode;
}

const HEADING_STYLES: Record<HeadingLevel, string> = {
  h1: 'text-[length:var(--text-h1)] leading-[1.12] tracking-[-0.02em] font-semibold',
  h2: 'text-[length:var(--text-h2)] leading-[1.18] tracking-[-0.015em] font-semibold',
  h3: 'text-[length:var(--text-h3)] leading-[1.25] tracking-[-0.01em] font-semibold',
  h4: 'text-[length:var(--text-h4)] leading-[1.35] tracking-[-0.005em] font-medium',
};

export function Heading({
  level = 'h2',
  className,
  children,
  ...props
}: HeadingProps) {
  const Component = level;
  return (
    <Component
      className={cn(
        'font-display text-[var(--text-primary)] [text-wrap:balance]',
        HEADING_STYLES[level],
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

type TextVariant = 'lead' | 'body' | 'small' | 'caption' | 'label';
type TextTone = 'primary' | 'secondary' | 'muted' | 'brand' | 'accent';

export interface TextProps extends HTMLAttributes<HTMLElement> {
  as?: 'p' | 'span' | 'div';
  variant?: TextVariant;
  tone?: TextTone;
  tabular?: boolean;
  children: ReactNode;
}

const TEXT_VARIANT_STYLES: Record<TextVariant, string> = {
  lead: 'text-[length:var(--text-body-lg)] leading-[1.65] font-normal',
  body: 'text-[length:var(--text-body)] leading-[1.65] font-normal',
  small: 'text-[length:var(--text-body-sm)] leading-[1.55] font-normal',
  caption: 'text-[length:var(--text-caption)] leading-[1.45] font-normal',
  label: 'text-[length:var(--text-label)] leading-[1.35] font-medium tracking-[0.02em]',
};

const TEXT_TONE_STYLES: Record<TextTone, string> = {
  primary: 'text-[var(--text-primary)]',
  secondary: 'text-[var(--text-secondary)]',
  muted: 'text-[var(--text-muted)]',
  brand: 'text-[var(--brand-navy-text)]',
  accent: 'text-[var(--brand-green-text)]',
};

export function Text({
  as: Component = 'p',
  variant = 'body',
  tone = 'secondary',
  tabular = false,
  className,
  children,
  ...props
}: TextProps) {
  return (
    <Component
      className={cn(
        'font-sans',
        TEXT_VARIANT_STYLES[variant],
        TEXT_TONE_STYLES[tone],
        tabular && 'tabular-nums',
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
