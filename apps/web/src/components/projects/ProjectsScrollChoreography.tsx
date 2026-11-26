'use client';

import { useRef, type ReactNode } from 'react';
import { useGSAP } from '@gsap/react';
import {
  ensureGsapRegistered,
  GSAP_BREAKPOINTS,
  GSAP_DURATION,
  GSAP_EASE,
  ScrollTrigger,
} from '@/lib/gsap';

export function ProjectsScrollChoreography({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const gsap = ensureGsapRegistered();
      const mm = gsap.matchMedia();

      const setupReveal = (distance: number, duration: number) => {
        const items = gsap.utils.toArray<HTMLElement>(
          '.projects-reveal-item',
          rootRef.current,
        );

        items.forEach((item) => {
          const rect = item.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.96) {
            return;
          }

          gsap.from(item, {
            y: distance,
            opacity: 0,
            duration,
            ease: GSAP_EASE.architectural,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: item,
              start: 'top bottom',
              once: true,
            },
          });
        });

        ScrollTrigger.refresh();
      };

      mm.add(GSAP_BREAKPOINTS.desktop, () => {
        setupReveal(18, GSAP_DURATION.fast);
      });

      mm.add(GSAP_BREAKPOINTS.mobile, () => {
        setupReveal(10, GSAP_DURATION.fast);
      });

      const handleLoad = () => ScrollTrigger.refresh();
      window.addEventListener('load', handleLoad);

      return () => {
        window.removeEventListener('load', handleLoad);
        mm.revert();
      };
    },
    { scope: rootRef },
  );

  return <div ref={rootRef}>{children}</div>;
}
