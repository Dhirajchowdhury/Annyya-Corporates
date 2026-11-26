'use client';

import { Moon, Sun } from 'lucide-react';
import { motion } from 'motion/react';
import { useTheme } from '@/hooks/useTheme';
import { cn } from '@/lib/cn';
import { MOTION_TRANSITION } from '@/lib/motion';

export interface ThemeToggleProps {
  showLabel?: boolean;
  className?: string;
}

export function ThemeToggle({ showLabel = false, className }: ThemeToggleProps) {
  const { theme, mounted, toggleTheme } = useTheme();
  const isDark = mounted && theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={isDark}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]',
        'min-h-[44px] min-w-[44px] px-3 py-2 cursor-pointer whitespace-nowrap shrink-0',
        'hover:border-[var(--border-strong)] hover:bg-[var(--state-hover-bg)]',
        'transition-[background-color,border-color,color] duration-150',
        className,
      )}
    >
      <motion.span
        key={mounted ? theme : 'initial'}
        initial={mounted ? { opacity: 0, rotate: -18, scale: 0.85 } : false}
        animate={{ opacity: 1, rotate: 0, scale: 1 }}
        transition={MOTION_TRANSITION.micro}
        className="inline-flex items-center justify-center"
      >
        <Sun
          className="hidden h-4 w-4 text-[var(--brand-green-text)] dark:block"
          aria-hidden="true"
        />
        <Moon
          className="block h-4 w-4 text-[var(--brand-navy-text)] dark:hidden"
          aria-hidden="true"
        />
      </motion.span>
      {showLabel && (
        <span className="text-[length:var(--text-body-sm)] font-medium">
          <span className="hidden dark:inline">Light Mode</span>
          <span className="inline dark:hidden">Dark Mode</span>
        </span>
      )}
    </button>
  );
}
