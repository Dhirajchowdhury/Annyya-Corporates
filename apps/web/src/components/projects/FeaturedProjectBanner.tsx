'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import type { FeaturedFlagshipBannerData } from '@/lib/projects/project-types';
import { MOTION_TRANSITION } from '@/lib/motion';
import { Container } from '@/components/layout/Container';

export interface FeaturedProjectBannerProps {
  banner: FeaturedFlagshipBannerData;
}

export function FeaturedProjectBanner({ banner }: FeaturedProjectBannerProps) {
  return (
    <section
      aria-label="Featured Flagship Project: Dankuni Smart City"
      className="relative w-full overflow-hidden border-b border-white/15 bg-[#08101C] text-white"
    >
      {/* Architectural Backdrop + Measured Navy/Slate Contrast Scrim */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src={banner.backgroundImageSrc}
          alt={banner.backgroundImageAlt}
          fill
          priority
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08101C]/96 via-[#10294C]/88 to-[#174783]/72" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08101C]/85 via-transparent to-[#08101C]/45" />
      </div>

      <Container className="relative z-10 py-10 sm:py-12 lg:py-14">
        <motion.div
          initial={{ y: 10 }}
          animate={{ y: 0 }}
          transition={MOTION_TRANSITION.standard}
          className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10"
        >
          <div className="space-y-4 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2 text-[length:var(--text-label)] font-medium text-[#A8DF6E]">
              <span>{banner.label}</span>
              <span aria-hidden="true" className="hidden sm:inline text-white/40">
                ·
              </span>
              <span className="text-white/85">Priority Township by Annya Corporate</span>
            </div>

            <h1 className="font-display text-[length:var(--text-h1)] font-semibold leading-[1.1] tracking-[-0.02em] text-white [text-wrap:balance]">
              {banner.name}
            </h1>

            <p className="max-w-2xl text-[length:var(--text-body)] leading-[1.65] text-white/85">
              {banner.description}
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-[length:var(--text-body-sm)] text-white/90">
              <span className="inline-flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A8DF6E]" aria-hidden="true" />
                <span>{banner.location}</span>
              </span>
            </div>
          </div>

          <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end lg:text-right">
            <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-[length:var(--text-caption)] font-medium text-white/80 lg:justify-end tabular-nums">
              {banner.highlights.map((item, idx) => (
                <li key={item} className="inline-flex items-center gap-2">
                  {idx > 0 && (
                    <span aria-hidden="true" className="hidden sm:inline text-white/35">
                      ·
                    </span>
                  )}
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Link
              href={banner.href}
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-[var(--radius-md)] bg-[var(--brand-green)] px-6 py-3 text-[length:var(--text-body-sm)] font-semibold text-[#0B1904] hover:bg-[var(--brand-green-hover)] transition-colors whitespace-nowrap shrink-0 shadow-sm"
            >
              <span>{banner.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
