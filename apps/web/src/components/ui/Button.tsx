'use client';

import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/cn';
import type { ButtonSize, ButtonVariant } from '@/types/ui';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--brand-navy)] text-[var(--text-on-navy)] hover:bg-[var(--brand-navy-hover)] active:bg-[var(--brand-navy-active)] border border-transparent shadow-sm',
  secondary:
    'bg-[var(--brand-green)] text-[var(--text-on-green)] hover:bg-[var(--brand-green-hover)] border border-transparent shadow-sm font-semibold',
  outline:
    'bg-transparent text-[var(--text-primary)] border border-[var(--border-strong)] hover:bg-[var(--state-hover-bg)] active:bg-[var(--state-active-bg)]',
  text:
    'bg-transparent text-[var(--brand-navy-text)] hover:bg-[var(--state-hover-bg)] active:bg-[var(--state-active-bg)] border border-transparent',
  icon:
    'bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:bg-[var(--state-hover-bg)]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-3.5 py-2 text-[length:var(--text-body-sm)] gap-1.5',
  md: 'min-h-[44px] px-5 py-2.5 text-[length:var(--text-body-sm)] gap-2',
  lg: 'min-h-[48px] px-6 py-3 text-[length:var(--text-body)] gap-2.5',
};

const ICON_SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] min-w-[40px] p-2',
  md: 'min-h-[44px] min-w-[44px] p-2.5',
  lg: 'min-h-[48px] min-w-[48px] p-3',
};

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  leftIcon,
  rightIcon,
  fullWidth = false,
  type = 'button',
  className,
  children,
  ...props
}: ButtonProps) {
  const isDisabled = Boolean(disabled || loading);
  const sizeStyles = variant === 'icon' ? ICON_SIZE_CLASSES[size] : SIZE_CLASSES[size];

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={cn(
        'inline-flex items-center justify-center rounded-[var(--radius-md)] font-sans font-medium whitespace-nowrap shrink-0 cursor-pointer select-none',
        'transition-[background-color,border-color,color,transform,box-shadow] duration-[180ms] ease-[cubic-bezier(0.16,1,0.3,1)]',
        'active:scale-[0.985] disabled:opacity-55 disabled:pointer-events-none',
        VARIANT_CLASSES[variant],
        sizeStyles,
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
      ) : (
        leftIcon && <span className="shrink-0 inline-flex">{leftIcon}</span>
      )}
      {children}
      {!loading && rightIcon && (
        <span className="shrink-0 inline-flex">{rightIcon}</span>
      )}
    </button>
  );
}
