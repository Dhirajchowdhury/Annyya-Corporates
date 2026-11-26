'use client';

import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { fadeUpVariants, MOTION_TRANSITION } from '@/lib/motion';
import { cn } from '@/lib/cn';

export interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <motion.div
      variants={fadeUpVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.05 }}
      transition={{
        ...MOTION_TRANSITION.reveal,
        delay,
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
