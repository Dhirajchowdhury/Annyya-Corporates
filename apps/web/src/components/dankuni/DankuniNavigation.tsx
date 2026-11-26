'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { DANKUNI_SECTION_NAV, type DankuniNavItem } from '@/config/dankuni-smart-city';
import { computeActiveSectionId } from '@/lib/dankuni-navigation';
import { cn } from '@/lib/cn';
import { Container } from '@/components/layout/Container';

export function DankuniNavigation() {
  const [activeId, setActiveId] = useState<DankuniNavItem['id']>('overview');
  const linkRefs = useRef<Partial<Record<DankuniNavItem['id'], HTMLAnchorElement | null>>>({});
  const programmaticScrollUntilRef = useRef<number>(0);

  useEffect(() => {
    let rafId = 0;

    const updateActiveSection = () => {
      if (Date.now() < programmaticScrollUntilRef.current) return;

      const positions = DANKUNI_SECTION_NAV.map((item) => {
        const el = document.getElementById(item.id);
        const top = el ? el.getBoundingClientRect().top + window.scrollY : Number.MAX_SAFE_INTEGER;
        return { id: item.id, top };
      });

      const nextActive = computeActiveSectionId(positions, window.scrollY, 152) as
        | DankuniNavItem['id']
        | null;

      if (nextActive) {
        setActiveId((prev) => (prev === nextActive ? prev : nextActive));
      }
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateActiveSection();
      });
    };

    updateActiveSection();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    const activeLink = linkRefs.current[activeId];
    if (!activeLink) return;
    activeLink.scrollIntoView({
      behavior: 'smooth',
      inline: 'nearest',
      block: 'nearest',
    });
  }, [activeId]);

  const handleAnchorClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    targetId: DankuniNavItem['id'],
  ) => {
    const el = document.getElementById(targetId);
    if (!el) return;
    event.preventDefault();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    programmaticScrollUntilRef.current = reducedMotion ? 0 : Date.now() + 700;
    setActiveId(targetId);
    el.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
    window.history.replaceState(null, '', `#${targetId}`);
  };

  return (
    <div className="sticky top-16 z-30 h-12 w-full border-b border-[var(--border-subtle)] bg-[var(--bg-header)] backdrop-blur-md">
      <Container className="flex h-full items-center justify-between gap-4">
        <div className="hidden xl:flex items-center gap-3 shrink-0">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[length:var(--text-caption)] font-medium text-[var(--text-muted)] hover:text-[var(--brand-navy-text)] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Annya Corporate</span>
          </Link>
          <span aria-hidden="true" className="text-[var(--border-strong)]">
            /
          </span>
          <span className="font-display text-[length:var(--text-body-sm)] font-semibold text-[var(--text-primary)] whitespace-nowrap shrink-0">
            Dankuni Smart City
          </span>
        </div>

        <nav
          aria-label="Dankuni Smart City section navigation"
          className="flex h-full flex-1 items-center justify-start xl:justify-end gap-1 sm:gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {DANKUNI_SECTION_NAV.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                ref={(node) => {
                  linkRefs.current[item.id] = node;
                }}
                href={`#${item.id}`}
                onClick={(e) => handleAnchorClick(e, item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  'inline-flex h-full min-h-[44px] items-center border-b-2 px-2.5 sm:px-3 text-[length:var(--text-caption)] sm:text-[length:var(--text-body-sm)] font-medium whitespace-nowrap shrink-0 transition-colors',
                  isActive
                    ? 'border-[var(--brand-green)] text-[var(--brand-navy-text)]'
                    : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </Container>
    </div>
  );
}
