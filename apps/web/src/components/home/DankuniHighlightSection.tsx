import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CalendarClock, CheckCircle2, MapPin, Ruler } from 'lucide-react';
import { LOCAL_ASSETS } from '@/config/assets';
import { DANKUNI_SMART_CITY } from '@/config/company';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';

export function DankuniHighlightSection() {
  return (
    <Section
      id="dankuni-highlight"
      spacing="spacious"
      surface="contrast"
      className="relative overflow-hidden"
    >
      <Container>
        <div className="flex flex-col gap-10 lg:gap-12">
          {/* Editorial Spotlight Header */}
          <div className="home-reveal-item flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <p className="text-[length:var(--text-label)] font-medium text-[#9AE04F]">
                03. Flagship Project Spotlight
              </p>
              <h2 className="font-display text-[length:var(--text-h1)] font-semibold leading-[1.1] tracking-[-0.02em] text-white [text-wrap:balance]">
                {DANKUNI_SMART_CITY.title}
              </h2>
              <p className="text-[length:var(--text-body-lg)] leading-relaxed text-[#C5D1E0]">
                {DANKUNI_SMART_CITY.overview}
              </p>
            </div>

            <Link
              href={DANKUNI_SMART_CITY.href}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 self-start lg:self-auto rounded-[var(--radius-md)] bg-[var(--brand-green)] px-6 py-3 text-[length:var(--text-body-sm)] font-semibold text-[#0B1904] hover:bg-[var(--brand-green-hover)] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Visit Dankuni Smart City Page</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Immersive Media + Verified Infrastructure Details */}
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            <div className="home-reveal-item relative aspect-[16/10] lg:aspect-auto lg:min-h-[440px] overflow-hidden rounded-[var(--radius-xl)] border border-white/15 bg-[#0B1626] lg:col-span-7">
              <Image
                src={LOCAL_ASSETS.projects.dankuniHighlight}
                alt="Wide avenue, street lighting, water pond, and jogging trail at Dankuni Smart City"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>

            <div className="home-reveal-item flex flex-col justify-between gap-6 rounded-[var(--radius-xl)] border border-white/15 bg-white/[0.04] p-6 sm:p-8 lg:col-span-5">
              <div className="space-y-5">
                <div className="space-y-3 border-b border-white/12 pb-5">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-1 h-4 w-4 shrink-0 text-[#9AE04F]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[length:var(--text-caption)] font-medium text-[#96A8BF]">
                        Verified Location Corridor
                      </p>
                      <p className="mt-0.5 text-[length:var(--text-body-sm)] font-medium text-white">
                        {DANKUNI_SMART_CITY.locationSummary}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div className="flex items-start gap-2.5">
                      <Ruler
                        className="mt-1 h-4 w-4 shrink-0 text-[#85B7F4]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-[length:var(--text-caption)] text-[#96A8BF]">
                          Plot Sizes
                        </p>
                        <p className="text-[length:var(--text-body-sm)] font-medium text-white tabular-nums">
                          {DANKUNI_SMART_CITY.plotRange}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <CalendarClock
                        className="mt-1 h-4 w-4 shrink-0 text-[#85B7F4]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-[length:var(--text-caption)] text-[#96A8BF]">
                          Possession Target
                        </p>
                        <p className="text-[length:var(--text-body-sm)] font-medium text-white tabular-nums">
                          December 2027
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-[length:var(--text-h4)] font-medium text-white">
                    Planned Infrastructure &amp; Community Amenities
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {DANKUNI_SMART_CITY.amenities.map((amenity) => (
                      <li
                        key={amenity}
                        className="flex items-start gap-2.5 text-[length:var(--text-body-sm)] text-[#C5D1E0]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#9AE04F]"
                          aria-hidden="true"
                        />
                        <span>{amenity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/#enquiry"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] border border-white/25 bg-white/10 px-4 py-2 text-[length:var(--text-body-sm)] font-medium text-white hover:bg-white/20 transition-colors whitespace-nowrap"
                >
                  Enquire About Dankuni Smart City
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
