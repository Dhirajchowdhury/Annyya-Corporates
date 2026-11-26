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

export function DankuniScrollChoreography({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const gsap = ensureGsapRegistered();
      const mm = gsap.matchMedia();

      const setupReveal = (distance: number, duration: number, enableParallax: boolean) => {
        const items = gsap.utils.toArray<HTMLElement>(
          '.dankuni-reveal-item',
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

        if (enableParallax) {
          const heroMedia = rootRef.current?.querySelector<HTMLElement>(
            '.dankuni-hero-media',
          );
          if (heroMedia) {
            gsap.to(heroMedia, {
              yPercent: 6,
              ease: 'none',
              scrollTrigger: {
                trigger: heroMedia,
                start: 'top top',
                end: 'bottom top',
                scrub: true,
              },
            });
          }
        }

        ScrollTrigger.refresh();
      };

      mm.add(GSAP_BREAKPOINTS.desktop, () => {
        setupReveal(20, GSAP_DURATION.fast, true);
      });

      mm.add(GSAP_BREAKPOINTS.mobile, () => {
        setupReveal(12, GSAP_DURATION.fast, false);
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
