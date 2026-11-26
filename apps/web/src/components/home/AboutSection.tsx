import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { LOCAL_ASSETS } from '@/config/assets';
import { COMPANY_INFO, REAL_ESTATE_SERVICES } from '@/config/company';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Heading, Text } from '@/components/ui/Typography';

export function AboutSection() {
  return (
    <Section id="about" spacing="spacious" surface="canvas">
      <Container>
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Narrative Column */}
          <div className="home-reveal-item flex flex-col justify-between gap-8 lg:col-span-6">
            <div className="space-y-4">
              <p className="text-[length:var(--text-label)] font-medium text-[var(--brand-green-text)]">
                01. About {COMPANY_INFO.brandName}
              </p>

              <Heading level="h2" className="max-w-xl">
                Real Estate Guided by Transparent Documentation and Ground-Level Presence
              </Heading>

              <Text variant="lead" tone="secondary">
                {COMPANY_INFO.legalName} brings together planned residential land
                developments, property advisory under {COMPANY_INFO.realEstateWing}, legal
                support, and home-finance facilitation across Hooghly and Greater Kolkata.
              </Text>

              <Text variant="body" tone="secondary">
                With our registered office in Rishra and corporate office in Uttarpara, we
                focus on clear project communication, verified documentation, and attentive
                guidance—from evaluating a residential plot in Dankuni to completing
                financing and possession milestones.
              </Text>
            </div>

            <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              {REAL_ESTATE_SERVICES.map((service) => (
                <div key={service.title} className="py-4">
                  <h3 className="font-display text-[length:var(--text-h4)] font-medium text-[var(--text-primary)]">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-[length:var(--text-body-sm)] leading-relaxed text-[var(--text-muted)]">
                    {service.detail}
                  </p>
                </div>
              ))}
            </div>

            <div>
              <Link
                href="/about"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-[length:var(--text-body-sm)] font-medium text-[var(--text-primary)] hover:bg-[var(--state-hover-bg)] transition-colors whitespace-nowrap"
              >
                <span>Learn About Annya Corporate</span>
                <ArrowRight className="h-4 w-4 text-[var(--brand-navy-text)]" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Architectural Photography Column */}
          <div className="home-reveal-item flex flex-col lg:col-span-6">
            <div className="group relative flex-1 overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] min-h-[340px] sm:min-h-[420px] lg:min-h-full">
              <Image
                src={LOCAL_ASSETS.about.architectureImage}
                alt="Contemporary corporate architectural facade and landscaped courtyard"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                referrerPolicy="no-referrer"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#08101C]/88 via-[#08101C]/45 to-transparent p-6">
                <p className="text-[length:var(--text-caption)] font-medium text-[#9AE04F]">
                  Hooghly Regional Presence
                </p>
                <p className="mt-1 font-display text-[length:var(--text-h4)] font-medium text-white">
                  Rishra Head Office · Uttarpara Corporate Office · Dankuni Growth Corridor
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
