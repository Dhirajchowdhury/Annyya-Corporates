import Link from 'next/link';
import { ArrowLeft, ArrowRight, Building2 } from 'lucide-react';
import { discoverLocalMediaAssets } from '@/lib/media';
import { SiteHeader } from '@/components/navigation/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Heading, Text } from '@/components/ui/Typography';

export default function ProjectNotFound() {
  const media = discoverLocalMediaAssets();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <SiteHeader currentPath="/projects" logoSrc={media.brandLogoSrc} />

      <main className="flex-1 flex items-center">
        <Section spacing="spacious" surface="canvas" className="w-full">
          <Container>
            <div className="mx-auto max-w-xl rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 sm:p-10 text-center shadow-[var(--shadow-card)]">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--brand-navy-subtle)] text-[var(--brand-navy-text)]">
                <Building2 className="h-6 w-6" aria-hidden="true" />
              </div>

              <p className="mt-5 text-[length:var(--text-label)] font-medium text-[var(--brand-green-text)]">
                Development Not Found
              </p>

              <Heading level="h1" className="mt-2">
                We Couldn’t Locate That Project
              </Heading>

              <Text variant="body" tone="secondary" className="mt-3">
                The requested project slug does not match a published development in the Annya
                Corporate &amp; Nijashree Awas catalogue. Browse all regional projects or visit
                our flagship Dankuni Smart City experience below.
              </Text>

              <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  href="/projects"
                  className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--brand-navy)] px-5 py-2.5 text-[length:var(--text-body-sm)] font-medium text-[var(--text-on-navy)] hover:bg-[var(--brand-navy-hover)] transition-colors whitespace-nowrap"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to Projects Catalogue</span>
                </Link>

                <Link
                  href="/projects/dankuni-smart-city"
                  className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 py-2.5 text-[length:var(--text-body-sm)] font-medium text-[var(--text-primary)] hover:bg-[var(--state-hover-bg)] transition-colors whitespace-nowrap"
                >
                  <span>Explore Dankuni Smart City</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Container>
        </Section>
      </main>

      <SiteFooter logoSrc={media.brandLogoSrc} />
    </div>
  );
}
