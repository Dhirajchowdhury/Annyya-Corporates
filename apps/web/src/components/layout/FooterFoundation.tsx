import Link from 'next/link';
import { SITE_CONFIG } from '@/config/site';
import { Container } from './Container';
import { Divider } from '@/components/ui/Divider';
import { Text } from '@/components/ui/Typography';

export function FooterFoundation() {
  return (
    <footer className="w-full border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <Container className="py-10 flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-display text-base font-semibold text-[var(--text-primary)]">
              {SITE_CONFIG.legalName}
            </span>
            <Text variant="small" tone="muted">
              {SITE_CONFIG.tagline}
            </Text>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
            <Link
              href="/"
              className="text-[length:var(--text-body-sm)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap"
            >
              Foundation
            </Link>
            <Link
              href="/design-system"
              className="text-[length:var(--text-body-sm)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap"
            >
              Design System
            </Link>
          </nav>
        </div>

        <Divider />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <Text variant="caption" tone="muted">
            Phase 1 Architecture & Design System Foundation
          </Text>
          <Text variant="caption" tone="muted">
            © {new Date().getFullYear()} {SITE_CONFIG.legalName}
          </Text>
        </div>
      </Container>
    </footer>
  );
}
