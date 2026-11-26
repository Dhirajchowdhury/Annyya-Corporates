import { ArrowUpRight, Compass, MapPin, Navigation } from 'lucide-react';
import {
  DANKUNI_CONNECTIVITY_POINTS,
  DANKUNI_PROJECT_PROFILE,
} from '@/config/dankuni-smart-city';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Heading, Text } from '@/components/ui/Typography';

export function DankuniLocation() {
  return (
    <Section
      id="location"
      spacing="spacious"
      surface="surface"
      className="scroll-mt-32 border-y border-[var(--border-subtle)]"
    >
      <Container>
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Verified Location & Landmarks */}
          <div className="dankuni-reveal-item flex flex-col justify-between gap-6 lg:col-span-6">
            <div className="space-y-4">
              <p className="text-[length:var(--text-label)] font-medium text-[var(--brand-green-text)]">
                02. Location &amp; Connectivity
              </p>

              <Heading level="h2">
                Positioned Along the Dankuni &amp; NH-2 Growth Corridor
              </Heading>

              <Text variant="body" tone="secondary">
                Set within Dankuni, Hooghly (West Bengal – 712311), the project connects
                residential living with direct highway access, nearby schooling, and regional
                medical facilities.
              </Text>
            </div>

            <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              {DANKUNI_CONNECTIVITY_POINTS.map((point) => (
                <div key={point.title} className="py-4">
                  <p className="text-[length:var(--text-caption)] font-medium text-[var(--brand-navy-text)]">
                    {point.category}
                  </p>
                  <h3 className="mt-0.5 font-display text-[length:var(--text-h4)] font-medium text-[var(--text-primary)]">
                    {point.title}
                  </h3>
                  <p className="mt-1 text-[length:var(--text-body-sm)] leading-relaxed text-[var(--text-secondary)]">
                    {point.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Honest OpenStreetMap Corridor Explorer Placeholder (no fabricated pin/times) */}
          <div className="dankuni-reveal-item flex flex-col lg:col-span-6">
            <div className="flex flex-1 flex-col justify-between gap-6 rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 sm:p-8 shadow-[var(--shadow-card)]">
              <div className="flex flex-1 flex-col gap-5">
                <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--brand-navy-subtle)] text-[var(--brand-navy-text)]">
                      <Compass className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[length:var(--text-caption)] font-medium text-[var(--text-muted)]">
                        OpenStreetMap Corridor Reference
                      </p>
                      <h3 className="font-display text-[length:var(--text-h3)] font-semibold text-[var(--text-primary)]">
                        Dankuni, Hooghly · Pin 712311
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Architectural Corridor Map Schematic (Clean Placeholder Pending Exact Site Coordinates) */}
                <div className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-45"
                    style={{
                      backgroundImage:
                        'radial-gradient(var(--border-strong) 1px, transparent 1px)',
                      backgroundSize: '20px 20px',
                    }}
                  />

                  <div className="relative z-10 flex flex-1 flex-col justify-between gap-5">
                    <div className="flex items-start gap-3">
                      <MapPin
                        className="mt-1 h-5 w-5 shrink-0 text-[var(--brand-green-text)]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-display text-[length:var(--text-h4)] font-semibold text-[var(--text-primary)]">
                          Verified Site Corridor
                        </p>
                        <p className="mt-1 text-[length:var(--text-body-sm)] leading-relaxed text-[var(--text-secondary)]">
                          {DANKUNI_PROJECT_PROFILE.corridorAddress}
                        </p>
                        <p className="mt-2 text-[length:var(--text-caption)] leading-relaxed text-[var(--text-muted)]">
                          Regional anchor landmarks: Durgapur Expressway (NH-2) · Delhi World
                          Public School · Orchid Hospital &amp; Diagnostics
                        </p>
                      </div>
                    </div>

                    <div className="rounded-[var(--radius-md)] border border-[var(--status-info-border)] bg-[var(--status-info-bg)] p-4 text-[length:var(--text-body-sm)] leading-relaxed text-[var(--status-info)]">
                      <p className="font-medium">
                        Interactive OpenStreetMap Site Pin Pending Exact Survey Coordinates
                      </p>
                      <p className="mt-1 text-[length:var(--text-caption)]">
                        To avoid displaying an approximate or misleading map marker, the exact
                        interactive pin will activate once final latitude/longitude survey
                        coordinates are supplied by Annya Corporate.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-1">
                <a
                  href={DANKUNI_PROJECT_PROFILE.osmSearchHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--brand-navy)] px-5 py-2.5 text-[length:var(--text-body-sm)] font-medium text-[var(--text-on-navy)] hover:bg-[var(--brand-navy-hover)] transition-colors whitespace-nowrap"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  <span>View Dankuni on OpenStreetMap</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-[length:var(--text-body-sm)] font-medium text-[var(--text-primary)] hover:bg-[var(--state-hover-bg)] transition-colors whitespace-nowrap"
                >
                  Arrange Site Visit
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
