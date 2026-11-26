import type { Transition, Variants } from 'motion/react';

export const MOTION_EASING = {
  /** Architectural deceleration curve for smooth settling */
  architectural: [0.16, 1, 0.3, 1] as const,
  /** Responsive micro-interaction curve */
  snappy: [0.2, 0.8, 0.2, 1] as const,
  /** Gentle exit curve */
  exit: [0.4, 0, 1, 1] as const,
};

export const MOTION_DURATION = {
  instant: 0.14,
  fast: 0.2,
  standard: 0.36,
  deliberate: 0.56,
} as const;

export const MOTION_TRANSITION: Record<'micro' | 'standard' | 'reveal', Transition> = {
  micro: {
    duration: MOTION_DURATION.fast,
    ease: MOTION_EASING.snappy,
  },
  standard: {
    duration: MOTION_DURATION.standard,
    ease: MOTION_EASING.architectural,
  },
  reveal: {
    duration: MOTION_DURATION.deliberate,
    ease: MOTION_EASING.architectural,
  },
};

export const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: MOTION_TRANSITION.reveal,
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.04,
    },
  },
};
