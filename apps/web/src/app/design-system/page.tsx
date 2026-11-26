import type { Metadata } from 'next';
import { DesignSystemShowcase } from '@/components/design-system/DesignSystemShowcase';

export const metadata: Metadata = {
  title: 'Design System Preview',
  description:
    'Internal Phase 1 design system showcase for Annya Corporate V1 covering tokens, typography, components, themes, and animations.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function DesignSystemPage() {
  return <DesignSystemShowcase />;
}
