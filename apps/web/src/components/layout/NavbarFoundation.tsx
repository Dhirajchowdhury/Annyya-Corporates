'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { cn } from '@/lib/cn';
import { Container } from './Container';
import { ThemeToggle } from './ThemeToggle';
import { MobileDrawer } from './MobileDrawer';

export interface NavbarFoundationProps {
  currentPath?: string;
  className?: string;
}

const FOUNDATION_NAV_LINKS = [
  { label: 'Overview', href: '/' },
  { label: 'Design System', href: '/design-system' },
] as const;

export function NavbarFoundation({
  currentPath = '/',
  className,
}: NavbarFoundationProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-40 h-16 w-full border-b border-[var(--border-subtle)] bg-[var(--bg-header)] backdrop-blur-md',
          className,
        )}
      >
        <Container className="flex h-full items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            href="/"
            className="font-display text-lg font-semibold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0 flex items-center gap-2.5"
          >
            <span
              aria-hidden="true"
              className="inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--brand-navy)] text-[var(--text-on-navy)] text-xs font-bold"
            >
              A
            </span>
            <span>{SITE_CONFIG.brandName}</span>
          </Link>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary foundation navigation"
            className="hidden md:flex items-center gap-7"
          >
            {FOUNDATION_NAV_LINKS.map((item) => {
              const active = currentPath === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'text-[length:var(--text-body-sm)] font-medium whitespace-nowrap shrink-0 transition-colors py-1 border-b-2',
                    active
                      ? 'text-[var(--brand-navy-text)] border-[var(--brand-green)]'
                      : 'text-[var(--text-secondary)] border-transparent hover:text-[var(--text-primary)]',
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Primary utility / CTA zone */}
          <div className="flex items-center gap-2.5 shrink-0">
            <ThemeToggle />
            <Link
              href="/design-system"
              className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-[var(--radius-md)] bg-[var(--brand-navy)] text-[var(--text-on-navy)] hover:bg-[var(--brand-navy-hover)] text-[length:var(--text-body-sm)] font-medium whitespace-nowrap shrink-0 transition-colors"
            >
              System Preview
            </Link>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="inline-flex md:hidden items-center justify-center min-h-[44px] min-w-[44px] rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--state-hover-bg)] cursor-pointer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        links={FOUNDATION_NAV_LINKS}
      />
    </>
  );
}
