'use client';

import { useId, type SelectHTMLAttributes } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Label } from './Label';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  helperText?: string;
  error?: string;
  placeholder?: string;
  options: readonly SelectOption[];
}

export function Select({
  id,
  label,
  helperText,
  error,
  placeholder,
  options,
  required,
  className,
  ...props
}: SelectProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const helperId = `${selectId}-helper`;
  const errorId = `${selectId}-error`;
  const describedBy = error ? errorId : helperText ? helperId : undefined;

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <Label htmlFor={selectId} required={required}>
          {label}
        </Label>
      )}
      <div className="relative">
        <select
          id={selectId}
          required={required}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          className={cn(
            'w-full min-h-[44px] appearance-none rounded-[var(--radius-md)] bg-[var(--bg-surface)] pl-3.5 pr-10 py-2.5',
            'font-sans text-[length:var(--text-body)] text-[var(--text-primary)]',
            'border transition-[border-color,box-shadow,background-color] duration-150 cursor-pointer',
            error
              ? 'border-[var(--status-error)] focus:border-[var(--status-error)]'
              : 'border-[var(--border-strong)] hover:border-[var(--text-secondary)] focus:border-[var(--border-focus)]',
            'disabled:opacity-55 disabled:cursor-not-allowed disabled:bg-[var(--bg-surface-subtle)]',
            className,
          )}
          {...props}
        >
          {placeholder && (
            <option
              value=""
              disabled
              className="bg-[var(--bg-surface)] text-[var(--text-muted)]"
            >
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option
              key={opt.value}
              value={opt.value}
              disabled={opt.disabled}
              className="bg-[var(--bg-surface)] text-[var(--text-primary)]"
            >
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]"
          aria-hidden="true"
        />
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
