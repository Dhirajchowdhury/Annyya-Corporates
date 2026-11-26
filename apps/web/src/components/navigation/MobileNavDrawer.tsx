'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronDown, X } from 'lucide-react';
import { HEADER_NAV } from '@/config/company';
import { cn } from '@/lib/cn';
import { MOTION_TRANSITION } from '@/lib/motion';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { Divider } from '@/components/ui/Divider';
import { BrandLogo } from './BrandLogo';

export interface MobileNavDrawerProps {
  open: boolean;
  onClose: () => void;
  currentPath: string;
  logoSrc?: string | null;
}

export function MobileNavDrawer({
  open,
  onClose,
  currentPath,
  logoSrc = null,
}: MobileNavDrawerProps) {
  const [projectsExpanded, setProjectsExpanded] = useState(true);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={MOTION_TRANSITION.micro}
            onClick={onClose}
            className="fixed inset-0 bg-[#08101C]/60 backdrop-blur-[2px]"
          />

          <motion.nav
            aria-label="Mobile menu"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={MOTION_TRANSITION.standard}
            className="fixed right-0 top-0 bottom-0 flex h-[100dvh] w-full max-w-[360px] flex-col justify-between overflow-y-auto border-l border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-elevated)]"
          >
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between gap-4">
                <BrandLogo logoSrc={logoSrc} href="/" />
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--state-hover-bg)] cursor-pointer shrink-0"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <Divider />

              <ul className="flex flex-col gap-1.5">
                <li>
                  <Link
                    href="/"
                    onClick={onClose}
                    className={cn(
                      'flex min-h-[48px] items-center rounded-[var(--radius-md)] px-3.5 text-[length:var(--text-body)] font-medium transition-colors',
                      currentPath === '/'
                        ? 'bg-[var(--brand-navy-subtle)] text-[var(--brand-navy-text)]'
                        : 'text-[var(--text-primary)] hover:bg-[var(--state-hover-bg)]',
                    )}
                  >
                    Home
                  </Link>
                </li>

                <li>
                  <button
                    type="button"
                    aria-expanded={projectsExpanded}
                    onClick={() => setProjectsExpanded((prev) => !prev)}
                    className="flex min-h-[48px] w-full items-center justify-between rounded-[var(--radius-md)] px-3.5 text-[length:var(--text-body)] font-medium text-[var(--text-primary)] hover:bg-[var(--state-hover-bg)] transition-colors cursor-pointer"
                  >
                    <span>Projects</span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 text-[var(--text-muted)] transition-transform duration-150',
                        projectsExpanded && 'rotate-180',
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {projectsExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={MOTION_TRANSITION.micro}
                        className="overflow-hidden"
                      >
                        <div className="mt-1.5 flex flex-col gap-1.5 pl-3">
                          {HEADER_NAV.projectsDropdown.map((item) => (
                            <Link
                              key={item.id}
                              href={item.href}
                              onClick={onClose}
                              className={cn(
                                'flex min-h-[48px] items-center justify-between gap-2 rounded-[var(--radius-md)] px-3.5 py-2.5 transition-colors',
                                item.isFlagship
                                  ? 'border border-[var(--status-success-border)] bg-[var(--brand-navy-subtle)]'
                                  : 'border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:bg-[var(--state-hover-bg)]',
                              )}
                            >
                              <div className="flex flex-col">
                                {item.isFlagship && (
                                  <span className="text-[length:var(--text-caption)] font-semibold text-[var(--brand-green-text)]">
                                    Flagship Project
                                  </span>
                                )}
                                <span className="text-[length:var(--text-body-sm)] font-semibold text-[var(--text-primary)]">
                                  {item.label}
                                </span>
                              </div>
                              <ArrowUpRight
                                className="h-4 w-4 shrink-0 text-[var(--brand-navy-text)]"
                                aria-hidden="true"
                              />
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>

                <li>
                  <Link
                    href="/about"
                    onClick={onClose}
                    className={cn(
                      'flex min-h-[48px] items-center rounded-[var(--radius-md)] px-3.5 text-[length:var(--text-body)] font-medium transition-colors',
                      currentPath === '/about'
                        ? 'bg-[var(--brand-navy-subtle)] text-[var(--brand-navy-text)]'
                        : 'text-[var(--text-primary)] hover:bg-[var(--state-hover-bg)]',
                    )}
                  >
                    About Annya
                  </Link>
                </li>

                <li>
                  <Link
                    href="/contact"
                    onClick={onClose}
                    className={cn(
                      'flex min-h-[48px] items-center rounded-[var(--radius-md)] px-3.5 text-[length:var(--text-body)] font-medium transition-colors',
                      currentPath === '/contact'
                        ? 'bg-[var(--brand-navy-subtle)] text-[var(--brand-navy-text)]'
                        : 'text-[var(--text-primary)] hover:bg-[var(--state-hover-bg)]',
                    )}
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-5">
              <ThemeToggle showLabel className="w-full" />
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href={HEADER_NAV.authLinks.login.href}
                  onClick={onClose}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-[length:var(--text-body-sm)] font-medium text-[var(--text-primary)] hover:bg-[var(--state-hover-bg)] transition-colors whitespace-nowrap"
                >
                  Login
                </Link>
                <Link
                  href={HEADER_NAV.authLinks.signup.href}
                  onClick={onClose}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] bg-[var(--brand-navy)] px-3 text-[length:var(--text-body-sm)] font-medium text-[var(--text-on-navy)] hover:bg-[var(--brand-navy-hover)] transition-colors whitespace-nowrap"
                >
                  Sign Up
                </Link>
              </div>
              <p className="text-center text-[length:var(--text-caption)] text-[var(--text-muted)]">
                Customer portal entry reserved for upcoming release.
              </p>
            </div>
          </motion.nav>
        </div>
      )}
    </AnimatePresence>
  );
}
