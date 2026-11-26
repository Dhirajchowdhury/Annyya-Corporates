'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { MOTION_TRANSITION } from '@/lib/motion';
import { SITE_CONFIG } from '@/config/site';
import { ThemeToggle } from './ThemeToggle';
import { AccountPlaceholder } from './AccountPlaceholder';
import { Divider } from '@/components/ui/Divider';

export interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  links: ReadonlyArray<{ label: string; href: string }>;
}

export function MobileDrawer({ open, onClose, links }: MobileDrawerProps) {
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={MOTION_TRANSITION.micro}
            onClick={onClose}
            className="fixed inset-0 bg-[#0D1929]/55 backdrop-blur-[2px]"
          />

          <motion.nav
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={MOTION_TRANSITION.standard}
            className="fixed right-0 top-0 bottom-0 flex w-full max-w-[340px] flex-col justify-between border-l border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-elevated)] h-[100dvh] overflow-y-auto"
          >
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between">
                <span className="font-display text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                  {SITE_CONFIG.brandName}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:bg-[var(--state-hover-bg)] cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <Divider />

              <ul className="flex flex-col gap-1">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className="flex items-center min-h-[48px] rounded-[var(--radius-md)] px-3 text-[length:var(--text-body)] font-medium text-[var(--text-primary)] hover:bg-[var(--state-hover-bg)] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3 pt-6 border-t border-[var(--border-subtle)]">
              <div className="flex items-center justify-between gap-3">
                <ThemeToggle showLabel className="flex-1" />
              </div>
              <AccountPlaceholder inlineNotice className="w-full [&>button]:w-full" />
            </div>
          </motion.nav>
        </div>
      )}
    </AnimatePresence>
  );
}
