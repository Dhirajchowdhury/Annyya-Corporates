'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let registered = false;

export function ensureGsapRegistered(): typeof gsap {
  if (typeof window !== 'undefined' && !registered) {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
  return gsap;
}

export const GSAP_EASE = {
  architectural: 'power3.out',
  editorial: 'power2.out',
  smoothInOut: 'power2.inOut',
} as const;

export const GSAP_DURATION = {
  fast: 0.35,
  standard: 0.65,
  slow: 0.9,
} as const;

export const GSAP_BREAKPOINTS = {
  desktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
  mobile: '(max-width: 1023px) and (prefers-reduced-motion: no-preference)',
  reduced: '(prefers-reduced-motion: reduce)',
} as const;

export { gsap, ScrollTrigger };
