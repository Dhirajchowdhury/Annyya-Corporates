import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { LOCAL_ASSETS } from '@/config/assets';
import {
  DANKUNI_OVERVIEW_FACTS,
  DANKUNI_PROJECT_PROFILE,
} from '@/config/dankuni-smart-city';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Heading, Text } from '@/components/ui/Typography';

export function DankuniOverview() {
  return (
    <Section
      id="overview"
      spacing="spacious"
      surface="canvas"
      className="scroll-mt-32"
    >
      <Container>
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Narrative + Verified Fact Grid */}
          <div className="dankuni-reveal-item flex flex-col justify-between gap-8 lg:col-span-7">
            <div className="space-y-4">
              <p className="text-[length:var(--text-label)] font-medium text-[var(--brand-green-text)]">
                01. Project Overview
              </p>

              <Heading level="h2" className="max-w-2xl">
                A Structured Residential Plotting Community in Dankuni, West Bengal
              </Heading>

              <Text variant="lead" tone="secondary">
                Dankuni Smart City is Annya Corporate Pvt. Ltd.’s flagship plotted residential
                development—designed for families and long-term landowners seeking clearly
                demarcated residential plots with modern campus infrastructure.
              </Text>

              <Text variant="body" tone="secondary">
                Located in Dankuni (Hooghly – 712311) near the Durgapur Expressway (NH-2) and
                Delhi World Public School, the development offers both standard and corner
                plots ranging from 720 to 3,600 sq. ft. Ground infrastructure is planned around
                14 ft and 16 ft wide internal metal roads, drainage, street lighting, 24/7
                CCTV surveillance, natural ponds, and community wellness spaces toward a
                December 2027 possession target.
              </Text>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 border-y border-[var(--border-subtle)] divide-y sm:divide-y-0 sm:gap-px bg-[var(--border-subtle)]">
              {DANKUNI_OVERVIEW_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="flex flex-col gap-1 bg-[var(--bg-canvas)] py-5 sm:p-5"
                >
                  <dt className="text-[length:var(--text-caption)] font-medium text-[var(--text-muted)]">
                    {fact.label}
                  </dt>
                  <dd className="font-display text-[length:var(--text-h3)] font-semibold text-[var(--text-primary)] tabular-nums">
                    {fact.value}
                  </dd>
                  <dd className="text-[length:var(--text-body-sm)] leading-relaxed text-[var(--text-secondary)]">
                    {fact.note}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-md)] bg-[var(--brand-navy)] px-5 py-2.5 text-[length:var(--text-body-sm)] font-medium text-[var(--text-on-navy)] hover:bg-[var(--brand-navy-hover)] transition-colors whitespace-nowrap"
              >
                <span>Request Plot Availability</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#amenities"
                className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-[length:var(--text-body-sm)] font-medium text-[var(--brand-navy-text)] hover:underline whitespace-nowrap"
              >
                <span>Explore Planned Infrastructure</span>
              </a>
            </div>
          </div>

          {/* Architectural Plot Visual */}
          <div className="dankuni-reveal-item flex flex-col lg:col-span-5">
            <div className="group relative flex-1 overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] min-h-[340px] sm:min-h-[420px] lg:min-h-full">
              <Image
                src={LOCAL_ASSETS.dankuni.demarcatedPlots}
                alt="Illustrative architectural view of demarcated plots along paved internal avenue"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                referrerPolicy="no-referrer"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#08101C]/90 via-[#08101C]/50 to-transparent p-6">
                <p className="text-[length:var(--text-caption)] font-medium text-[#A8DF6E]">
                  {DANKUNI_PROJECT_PROFILE.realEstateArm} · Illustrative Perspective
                </p>
                <p className="mt-1 font-display text-[length:var(--text-h4)] font-medium text-white">
                  Demarcated Standard &amp; Corner Plots · 14 &amp; 16 ft Internal Metal Roads
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
