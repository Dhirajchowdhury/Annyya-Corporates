'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import {
  ensureGsapRegistered,
  GSAP_BREAKPOINTS,
  GSAP_DURATION,
  GSAP_EASE,
} from '@/lib/gsap';
import { Heading, Text } from '@/components/ui/Typography';

const ARCHITECTURAL_PRINCIPLES = [
  {
    index: '01',
    title: 'Compositor-First Motion',
    detail:
      'Only transform and opacity properties animate during scroll, preserving 60fps fluidity on mobile Safari and Android Chrome.',
  },
  {
    index: '02',
    title: 'Responsive MatchMedia',
    detail:
      'GSAP ScrollTrigger adapts translation distances between desktop and mobile viewports and honors prefers-reduced-motion automatically.',
  },
  {
    index: '03',
    title: 'Strict React Cleanup',
    detail:
      'Every timeline is scoped via useGSAP() so App Router transitions revert ScrollTrigger instances without memory leaks.',
  },
] as const;

export function GsapScrollShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const gsap = ensureGsapRegistered();
      const mm = gsap.matchMedia();

      mm.add(GSAP_BREAKPOINTS.desktop, () => {
        gsap.from('.gsap-reveal-card', {
          y: 28,
          opacity: 0,
          duration: GSAP_DURATION.standard,
          ease: GSAP_EASE.architectural,
          stagger: 0.12,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 96%',
            once: true,
          },
        });
      });

      mm.add(GSAP_BREAKPOINTS.mobile, () => {
        gsap.from('.gsap-reveal-card', {
          y: 16,
          opacity: 0,
          duration: GSAP_DURATION.fast,
          ease: GSAP_EASE.editorial,
          stagger: 0.08,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 96%',
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef },
  );

  return (
    <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {ARCHITECTURAL_PRINCIPLES.map((item) => (
        <div
          key={item.index}
          className="gsap-reveal-card rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 flex flex-col gap-3"
        >
          <span className="font-mono text-[length:var(--text-label)] font-medium text-[var(--brand-green-text)] tabular-nums">
            {item.index}
          </span>
          <Heading level="h4">{item.title}</Heading>
          <Text variant="small" tone="secondary">
            {item.detail}
          </Text>
        </div>
      ))}
    </div>
  );
}
