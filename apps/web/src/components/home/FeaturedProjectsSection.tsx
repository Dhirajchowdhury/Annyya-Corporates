import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { FEATURED_PROJECTS } from '@/config/company';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Heading, Text } from '@/components/ui/Typography';

export function FeaturedProjectsSection() {
  const [flagship, secondary] = FEATURED_PROJECTS;

  if (!flagship || !secondary) {
    return null;
  }

  return (
    <Section
      id="projects"
      spacing="spacious"
      surface="surface"
      className="border-y border-[var(--border-subtle)]"
    >
      <Container>
        <div className="flex flex-col gap-10">
          {/* Section Header */}
          <div className="home-reveal-item flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-[length:var(--text-label)] font-medium text-[var(--brand-green-text)]">
                02. Featured Developments
              </p>
              <Heading level="h2">
                Flagship Township &amp; Regional Residential Portfolio
              </Heading>
              <Text variant="body" tone="secondary">
                Led by Dankuni Smart City alongside regional developments managed through
                Nijashree Awas, our full multi-project catalogue is structured for the
                upcoming database-driven release.
              </Text>
            </div>

            <Link
              href="/projects"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 self-start md:self-auto rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 py-2.5 text-[length:var(--text-body-sm)] font-medium text-[var(--text-primary)] hover:bg-[var(--state-hover-bg)] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore All Projects</span>
              <ArrowRight className="h-4 w-4 text-[var(--brand-navy-text)]" aria-hidden="true" />
            </Link>
          </div>

          {/* Asymmetric Priority Grid: Flagship (7 cols) + Secondary Portfolio (5 cols) */}
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Flagship Priority Card */}
            <article className="home-reveal-item group flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-strong)] bg-[var(--bg-canvas)] shadow-[var(--shadow-card)] lg:col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)]">
                <Image
                  src={flagship.imageSrc}
                  alt={flagship.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  referrerPolicy="no-referrer"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-8">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-[length:var(--text-caption)] font-medium">
                    <span className="text-[var(--brand-green-text)]">
                      {flagship.statusLabel}
                    </span>
                    <span aria-hidden="true" className="text-[var(--text-muted)]">
                      ·
                    </span>
                    <span className="text-[var(--text-muted)]">{flagship.location}</span>
                    <span aria-hidden="true" className="text-[var(--text-muted)]">
                      ·
                    </span>
                    <span className="text-[var(--text-muted)]">{flagship.category}</span>
                  </div>

                  <Heading level="h3" className="text-[length:var(--text-h2)]">
                    {flagship.title}
                  </Heading>

                  <Text variant="body" tone="secondary">
                    {flagship.summary}
                  </Text>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                    {flagship.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-[length:var(--text-body-sm)] text-[var(--text-primary)]"
                      >
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-[var(--brand-green-text)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5">
                  <Link
                    href={flagship.href}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--brand-navy)] px-5 py-2.5 text-[length:var(--text-body-sm)] font-medium text-[var(--text-on-navy)] hover:bg-[var(--brand-navy-hover)] transition-colors whitespace-nowrap"
                  >
                    <span>Explore Dankuni Smart City</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  <Link
                    href="/#enquiry"
                    className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-[length:var(--text-body-sm)] font-medium text-[var(--brand-navy-text)] hover:underline whitespace-nowrap"
                  >
                    <span>Request Plot Details</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>

            {/* Secondary Regional Portfolio Card */}
            <article className="home-reveal-item group flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)]">
                <Image
                  src={secondary.imageSrc}
                  alt={secondary.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  referrerPolicy="no-referrer"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-7">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-[length:var(--text-caption)] font-medium text-[var(--text-muted)]">
                    <span className="text-[var(--brand-navy-text)]">
                      {secondary.statusLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{secondary.location}</span>
                  </div>

                  <Heading level="h3">{secondary.title}</Heading>

                  <Text variant="small" tone="secondary">
                    {secondary.summary}
                  </Text>

                  <ul className="space-y-2 pt-2">
                    {secondary.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-[length:var(--text-body-sm)] text-[var(--text-secondary)]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-navy-text)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[var(--border-subtle)] pt-5">
                  <Link
                    href={secondary.href}
                    className="inline-flex min-h-[44px] w-full items-center justify-between rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-[length:var(--text-body-sm)] font-medium text-[var(--text-primary)] hover:bg-[var(--state-hover-bg)] transition-colors"
                  >
                    <span>Browse Other Projects</span>
                    <ArrowRight className="h-4 w-4 text-[var(--brand-navy-text)]" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </Container>
    </Section>
  );
}
