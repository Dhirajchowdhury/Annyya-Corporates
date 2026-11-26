'use client';

import { useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Label } from './Label';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  leftAdornment?: ReactNode;
  rightAdornment?: ReactNode;
}

export function Input({
  id,
  label,
  helperText,
  error,
  required,
  leftAdornment,
  rightAdornment,
  className,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helperId = `${inputId}-helper`;
  const errorId = `${inputId}-error`;
  const describedBy = error ? errorId : helperText ? helperId : undefined;

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <Label htmlFor={inputId} required={required}>
          {label}
        </Label>
      )}
      <div className="relative flex items-center">
        {leftAdornment && (
          <span className="pointer-events-none absolute left-3.5 text-[var(--text-muted)] inline-flex">
            {leftAdornment}
          </span>
        )}
        <input
          id={inputId}
          required={required}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          className={cn(
            'w-full min-h-[44px] rounded-[var(--radius-md)] bg-[var(--bg-surface)] px-3.5 py-2.5',
            'font-sans text-[length:var(--text-body)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]',
            'border transition-[border-color,box-shadow,background-color] duration-150',
            error
              ? 'border-[var(--status-error)] focus:border-[var(--status-error)]'
              : 'border-[var(--border-strong)] hover:border-[var(--text-secondary)] focus:border-[var(--border-focus)]',
            'disabled:opacity-55 disabled:cursor-not-allowed disabled:bg-[var(--bg-surface-subtle)]',
            Boolean(leftAdornment) && 'pl-10',
            Boolean(rightAdornment) && 'pr-10',
            className,
          )}
          {...props}
        />
        {rightAdornment && (
          <span className="absolute right-3.5 text-[var(--text-muted)] inline-flex">
            {rightAdornment}
          </span>
        )}
      </div>
      {error ? (
        <p id={errorId} role="alert" className="text-[length:var(--text-caption)] text-[var(--status-error)] font-medium">
          {error}
        </p>
      ) : (
        helperText && (
          <p id={helperId} className="text-[length:var(--text-caption)] text-[var(--text-muted)]">
            {helperText}
          </p>
        )
      )}
    </div>
  );
}
