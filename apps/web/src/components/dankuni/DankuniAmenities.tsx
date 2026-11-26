'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  Compass,
  Footprints,
  Route,
  ShieldCheck,
  Sparkles,
  Trees,
  Trophy,
  Users,
  Zap,
} from 'lucide-react';
import { LOCAL_ASSETS } from '@/config/assets';
import { DANKUNI_AMENITIES, type DankuniAmenityItem } from '@/config/dankuni-smart-city';
import { cn } from '@/lib/cn';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Heading, Text } from '@/components/ui/Typography';

type FilterCategory = 'All' | DankuniAmenityItem['category'];

const FILTER_OPTIONS: readonly FilterCategory[] = [
  'All',
  'Infrastructure',
  'Security & Utilities',
  'Nature & Wellness',
  'Community & Sports',
];

function AmenityIcon({ name }: { name: DankuniAmenityItem['iconName'] }) {
  const iconClass = 'h-5 w-5 text-[var(--brand-navy-text)]';
  switch (name) {
    case 'road':
      return <Route className={iconClass} aria-hidden="true" />;
    case 'compass':
      return <Compass className={iconClass} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case 'zap':
      return <Zap className={iconClass} aria-hidden="true" />;
    case 'trees':
      return <Trees className={iconClass} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case 'footprints':
      return <Footprints className={iconClass} aria-hidden="true" />;
    case 'trophy':
      return <Trophy className={iconClass} aria-hidden="true" />;
    case 'users':
      return <Users className={iconClass} aria-hidden="true" />;
  }
}

export function DankuniAmenities() {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');

  const visibleAmenities =
    selectedCategory === 'All'
      ? DANKUNI_AMENITIES
      : DANKUNI_AMENITIES.filter((item) => item.category === selectedCategory);

  return (
    <Section
      id="amenities"
      spacing="spacious"
      surface="canvas"
      className="scroll-mt-32"
    >
      <Container>
        <div className="flex flex-col gap-10">
          {/* Header & Interactive Category Segmented Filter */}
          <div className="dankuni-reveal-item flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-[length:var(--text-label)] font-medium text-[var(--brand-green-text)]">
                03. Amenities &amp; Facilities
              </p>
              <Heading level="h2">
                Planned Campus Infrastructure &amp; Community Facilities
              </Heading>
              <Text variant="body" tone="secondary">
                Every facility below reflects published project amenities for Dankuni Smart
                City—combining core road, power, drainage, and security infrastructure with
                everyday recreation and green spaces.
              </Text>
            </div>

            <div
              role="group"
              aria-label="Filter amenities by category"
              className="flex flex-wrap items-center gap-1.5 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5"
            >
              {FILTER_OPTIONS.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={isActive}
                    className={cn(
                      'min-h-[38px] rounded-[var(--radius-md)] px-3 py-1.5 text-[length:var(--text-caption)] font-medium transition-colors cursor-pointer whitespace-nowrap',
                      isActive
                        ? 'bg-[var(--brand-navy)] text-[var(--text-on-navy)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--state-hover-bg)] hover:text-[var(--text-primary)]',
                    )}
                  >
                    {category === 'All' ? 'All Facilities' : category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Supporting Visual Pairing */}
          <div className="dankuni-reveal-item grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="group relative aspect-[16/9] overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)]">
              <Image
                src={LOCAL_ASSETS.dankuni.naturalPondPark}
                alt="Illustrative perspective of natural water pond, brick jogging track, and senior citizen benches"
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 50vw"
                referrerPolicy="no-referrer"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#08101C]/88 via-[#08101C]/45 to-transparent p-5">
                <p className="text-[length:var(--text-caption)] font-medium text-[#A8DF6E]">
                  Nature &amp; Open Spaces · Illustrative Visual
                </p>
                <p className="mt-0.5 font-display text-[length:var(--text-h4)] font-medium text-white">
                  Natural Ponds, Jogging Track &amp; Senior Citizen Seating
                </p>
              </div>
            </div>

            <div className="group relative aspect-[16/9] overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)]">
              <Image
                src={LOCAL_ASSETS.dankuni.wellnessCourt}
                alt="Illustrative perspective of yoga pavilion, badminton court, and children play lawn"
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 50vw"
                referrerPolicy="no-referrer"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#08101C]/88 via-[#08101C]/45 to-transparent p-5">
                <p className="text-[length:var(--text-caption)] font-medium text-[#A8DF6E]">
                  Wellness &amp; Sports · Illustrative Visual
                </p>
                <p className="mt-0.5 font-display text-[length:var(--text-h4)] font-medium text-white">
                  Yoga Pavilion, Badminton Court &amp; Children’s Play Area
                </p>
              </div>
            </div>
          </div>

          {/* Amenities Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleAmenities.map((amenity) => (
              <article
                key={amenity.id}
                className="dankuni-reveal-item group flex flex-col gap-4 rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-card)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--brand-navy-subtle)]">
                    <AmenityIcon name={amenity.iconName} />
                  </div>
                  <span className="text-[length:var(--text-caption)] font-medium text-[var(--text-muted)]">
                    {amenity.category}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-display text-[length:var(--text-h4)] font-semibold text-[var(--text-primary)]">
                    {amenity.title}
                  </h3>
                  <p className="text-[length:var(--text-body-sm)] leading-relaxed text-[var(--text-secondary)]">
                    {amenity.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Incomplete Specs Disclosure */}
          <p className="text-[length:var(--text-caption)] leading-relaxed text-[var(--text-muted)]">
            Detailed engineering drawings, block-wise utility layouts, and final on-site
            photographs are shared directly during accompanied site visits at Dankuni Smart
            City.
          </p>
        </div>
      </Container>
    </Section>
  );
}
