'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';
import { MOTION_TRANSITION } from '@/lib/motion';
import type { DropdownOption } from '@/types/ui';

export interface DropdownProps {
  label: string;
  options: readonly DropdownOption[];
  align?: 'left' | 'right';
  className?: string;
}

export function Dropdown({
  label,
  options,
  align = 'left',
  className,
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open]);

  return (
    <div ref={containerRef} className={cn('relative inline-block', className)}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        aria-haspopup="menu"
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          'inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-[var(--radius-md)]',
          'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]',
          'text-[length:var(--text-body-sm)] font-medium whitespace-nowrap shrink-0 cursor-pointer',
          'hover:border-[var(--border-strong)] hover:bg-[var(--state-hover-bg)] transition-colors duration-150',
        )}
      >
        <span>{label}</span>
        <ChevronDown
          className={cn(
            'h-4 w-4 text-[var(--text-muted)] transition-transform duration-150',
            open && 'rotate-180',
          )}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={menuId}
            role="menu"
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={MOTION_TRANSITION.micro}
            className={cn(
              'absolute z-50 mt-2 min-w-[240px] rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-1.5 shadow-[var(--shadow-elevated)]',
              align === 'right' ? 'right-0' : 'left-0',
            )}
          >
            {options.map((option) => {
              const inner = (
                <div className="flex items-start gap-2.5">
                  {option.icon && (
                    <span className="mt-0.5 text-[var(--brand-navy-text)] shrink-0">
                      {option.icon}
                    </span>
                  )}
                  <div className="flex flex-col text-left">
                    <span className="text-[length:var(--text-body-sm)] font-medium text-[var(--text-primary)]">
                      {option.label}
                    </span>
                    {option.description && (
                      <span className="text-[length:var(--text-caption)] text-[var(--text-muted)]">
                        {option.description}
                      </span>
                    )}
                  </div>
                </div>
              );

              if (option.href) {
                return (
                  <Link
                    key={option.id}
                    role="menuitem"
                    href={option.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-[var(--radius-md)] px-3 py-2.5 min-h-[40px] hover:bg-[var(--state-hover-bg)] transition-colors"
                  >
                    {inner}
                  </Link>
                );
              }

              return (
                <button
                  key={option.id}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    option.onSelect?.();
                    setOpen(false);
                  }}
                  className="w-full rounded-[var(--radius-md)] px-3 py-2.5 min-h-[40px] hover:bg-[var(--state-hover-bg)] transition-colors cursor-pointer"
                >
                  {inner}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
