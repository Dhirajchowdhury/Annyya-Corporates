'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu } from 'lucide-react';
import { HEADER_NAV } from '@/config/company';
import { cn } from '@/lib/cn';
import { Container } from '@/components/layout/Container';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { BrandLogo } from './BrandLogo';
import { ProjectsDropdown } from './ProjectsDropdown';
import { MobileNavDrawer } from './MobileNavDrawer';

export interface SiteHeaderProps {
  currentPath?: string;
  logoSrc?: string | null;
}

export function SiteHeader({ currentPath = '/', logoSrc = null }: SiteHeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const isProjectsActive =
    currentPath === '/projects' || currentPath.startsWith('/projects/');

  return (
    <>
      <header className="sticky top-0 z-40 h-16 w-full border-b border-[var(--border-subtle)] bg-[var(--bg-header)] backdrop-blur-md">
        <Container className="flex h-full items-center justify-between gap-4 xl:gap-8">
          {/* Zone 1: Brand Mark & Wordmark */}
          <BrandLogo logoSrc={logoSrc} href="/" />

          {/* Zone 2: Primary Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7"
          >
            <Link
              href="/"
              className={cn(
                'py-1.5 text-[length:var(--text-body-sm)] font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors',
                currentPath === '/'
                  ? 'text-[var(--brand-navy-text)] border-[var(--brand-green)]'
                  : 'text-[var(--text-secondary)] border-transparent hover:text-[var(--text-primary)]',
              )}
            >
              Home
            </Link>

            <ProjectsDropdown active={isProjectsActive} />

            <Link
              href="/about"
              className={cn(
                'py-1.5 text-[length:var(--text-body-sm)] font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors',
                currentPath === '/about'
                  ? 'text-[var(--brand-navy-text)] border-[var(--brand-green)]'
                  : 'text-[var(--text-secondary)] border-transparent hover:text-[var(--text-primary)]',
              )}
            >
              About Annya
            </Link>

            <Link
              href="/contact"
              className={cn(
                'py-1.5 text-[length:var(--text-body-sm)] font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors',
                currentPath === '/contact'
                  ? 'text-[var(--brand-navy-text)] border-[var(--brand-green)]'
                  : 'text-[var(--text-secondary)] border-transparent hover:text-[var(--text-primary)]',
              )}
            >
              Contact Us
            </Link>
          </nav>

          {/* Zone 3: Theme Toggle, Future Auth Entry & Mobile Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <ThemeToggle />

            <div className="hidden sm:flex items-center gap-2">
              <Link
                href={HEADER_NAV.authLinks.login.href}
                className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] px-3.5 py-2 text-[length:var(--text-body-sm)] font-medium text-[var(--text-secondary)] hover:bg-[var(--state-hover-bg)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
              >
                Login
              </Link>
              <Link
                href={HEADER_NAV.authLinks.signup.href}
                className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] bg-[var(--brand-navy)] px-4 py-2 text-[length:var(--text-body-sm)] font-medium text-[var(--text-on-navy)] hover:bg-[var(--brand-navy-hover)] transition-colors whitespace-nowrap shrink-0"
              >
                Sign Up
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="inline-flex lg:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--state-hover-bg)] transition-colors cursor-pointer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      <MobileNavDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        currentPath={currentPath}
        logoSrc={logoSrc}
      />
    </>
  );
}
