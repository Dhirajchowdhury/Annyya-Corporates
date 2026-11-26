'use client';

import { useRef, type ReactNode } from 'react';
import { useGSAP } from '@gsap/react';
import {
  ensureGsapRegistered,
  GSAP_BREAKPOINTS,
  GSAP_DURATION,
  GSAP_EASE,
} from '@/lib/gsap';

export function HomeScrollChoreography({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const gsap = ensureGsapRegistered();
      const mm = gsap.matchMedia();

      const animateItems = (distance: number, duration: number) => {
        const items = gsap.utils.toArray<HTMLElement>('.home-reveal-item', rootRef.current);
        items.forEach((item) => {
          gsap.from(item, {
            y: distance,
            opacity: 0,
            duration,
            ease: GSAP_EASE.architectural,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: item,
              start: 'top 95%',
              once: true,
            },
          });
        });
      };

      mm.add(GSAP_BREAKPOINTS.desktop, () => {
        animateItems(24, GSAP_DURATION.standard);
      });

      mm.add(GSAP_BREAKPOINTS.mobile, () => {
        animateItems(14, GSAP_DURATION.fast);
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return <div ref={rootRef}>{children}</div>;
}
