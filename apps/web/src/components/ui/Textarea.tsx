'use client';

import { useId, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';
import { Label } from './Label';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
}

export function Textarea({
  id,
  label,
  helperText,
  error,
  required,
  rows = 4,
  className,
  ...props
}: TextareaProps) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;
  const helperId = `${textareaId}-helper`;
  const errorId = `${textareaId}-error`;
  const describedBy = error ? errorId : helperText ? helperId : undefined;

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <Label htmlFor={textareaId} required={required}>
          {label}
        </Label>
      )}
      <textarea
        id={textareaId}
        rows={rows}
        required={required}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={describedBy}
        className={cn(
          'w-full min-h-[112px] rounded-[var(--radius-md)] bg-[var(--bg-surface)] px-3.5 py-2.5',
          'font-sans text-[length:var(--text-body)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]',
          'border transition-[border-color,box-shadow,background-color] duration-150 resize-y',
          error
            ? 'border-[var(--status-error)] focus:border-[var(--status-error)]'
            : 'border-[var(--border-strong)] hover:border-[var(--text-secondary)] focus:border-[var(--border-focus)]',
          'disabled:opacity-55 disabled:cursor-not-allowed disabled:bg-[var(--bg-surface-subtle)]',
          className,
        )}
        {...props}
      />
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
