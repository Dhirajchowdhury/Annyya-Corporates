import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { discoverLocalMediaAssets } from '@/lib/media';
import { SiteHeader } from '@/components/navigation/SiteHeader';
import { SiteFooter } from './SiteFooter';
import { Container } from './Container';
import { Section } from './Section';
import { ContentCard } from '@/components/ui/Card';
import { DisplayHeading, Heading, Text } from '@/components/ui/Typography';

export interface RouteFoundationShellProps {
  currentPath: string;
  eyebrow: string;
  title: string;
  description: string;
  plannedNotes: readonly string[];
  primaryAction?: { label: string; href: string };
}

export function RouteFoundationShell({
  currentPath,
  eyebrow,
  title,
  description,
  plannedNotes,
  primaryAction,
}: RouteFoundationShellProps) {
  const { brandLogoSrc } = discoverLocalMediaAssets();

  return (
    <div className="min-h-dvh flex flex-col">
      <SiteHeader currentPath={currentPath} logoSrc={brandLogoSrc} />

      <main className="flex-1">
        <Section spacing="spacious" surface="canvas">
          <Container size="lg">
            <div className="max-w-3xl space-y-5">
              <p className="text-[length:var(--text-label)] font-medium text-[var(--brand-green-text)]">
                {eyebrow}
              </p>
              <DisplayHeading>{title}</DisplayHeading>
              <Text variant="lead" tone="secondary">
                {description}
              </Text>
            </div>

            <ContentCard elevated className="mt-10 max-w-3xl space-y-5 p-6 sm:p-8">
              <Heading level="h3">Scheduled Route Scope</Heading>
              <ul className="space-y-2.5 text-[length:var(--text-body-sm)] text-[var(--text-secondary)]">
                {plannedNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-green)]"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {primaryAction && (
                  <Link
                    href={primaryAction.href}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--brand-navy)] px-5 py-2.5 text-[length:var(--text-body-sm)] font-medium text-[var(--text-on-navy)] hover:bg-[var(--brand-navy-hover)] transition-colors whitespace-nowrap"
                  >
                    <span>{primaryAction.label}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
                <Link
                  href="/"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-[length:var(--text-body-sm)] font-medium text-[var(--text-primary)] hover:bg-[var(--state-hover-bg)] transition-colors whitespace-nowrap"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Return to Homepage</span>
                </Link>
              </div>
            </ContentCard>
          </Container>
        </Section>
      </main>

      <SiteFooter logoSrc={brandLogoSrc} />
    </div>
  );
}
