'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Building2, ChevronDown, Compass } from 'lucide-react';
import { HEADER_NAV } from '@/config/company';
import { cn } from '@/lib/cn';
import { MOTION_TRANSITION } from '@/lib/motion';

export interface ProjectsDropdownProps {
  active?: boolean;
}

export function ProjectsDropdown({ active = false }: ProjectsDropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    const onPointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative inline-flex items-center">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        aria-haspopup="menu"
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          'inline-flex items-center gap-1.5 py-1.5 text-[length:var(--text-body-sm)] font-medium whitespace-nowrap shrink-0 cursor-pointer border-b-2 transition-colors',
          active || open
            ? 'text-[var(--brand-navy-text)] border-[var(--brand-green)]'
            : 'text-[var(--text-secondary)] border-transparent hover:text-[var(--text-primary)]',
        )}
      >
        <span>Projects</span>
        <ChevronDown
          className={cn(
            'h-3.5 w-3.5 text-[var(--text-muted)] transition-transform duration-150',
            open && 'rotate-180 text-[var(--brand-navy-text)]',
          )}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={menuId}
            role="menu"
            aria-label="Projects navigation"
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={MOTION_TRANSITION.micro}
            className="absolute left-0 top-full z-50 mt-3 w-[340px] rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-2 shadow-[var(--shadow-elevated)]"
          >
            <div className="flex flex-col gap-1.5">
              {HEADER_NAV.projectsDropdown.map((item) => (
                <Link
                  key={item.id}
                  role="menuitem"
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'group flex items-start justify-between gap-3 rounded-[var(--radius-md)] p-3.5 transition-colors',
                    item.isFlagship
                      ? 'border border-[var(--status-success-border)] bg-[var(--brand-navy-subtle)] hover:bg-[var(--state-active-bg)]'
                      : 'border border-transparent hover:bg-[var(--state-hover-bg)]',
                  )}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={cn(
                        'mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)]',
                        item.isFlagship
                          ? 'bg-[var(--brand-navy)] text-[var(--text-on-navy)]'
                          : 'bg-[var(--bg-surface-subtle)] text-[var(--brand-navy-text)]',
                      )}
                    >
                      {item.isFlagship ? (
                        <Compass className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Building2 className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                    <div className="flex flex-col gap-0.5">
                      {item.isFlagship && (
                        <span className="text-[length:var(--text-caption)] font-semibold text-[var(--brand-green-text)]">
                          Flagship Township
                        </span>
                      )}
                      <span className="text-[length:var(--text-body-sm)] font-semibold text-[var(--text-primary)]">
                        {item.label}
                      </span>
                      <span className="text-[length:var(--text-caption)] leading-snug text-[var(--text-muted)]">
                        {item.description}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--brand-navy-text)]"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
