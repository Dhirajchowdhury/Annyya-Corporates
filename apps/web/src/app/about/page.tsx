import type { Metadata } from 'next';
import { RouteFoundationShell } from '@/components/layout/RouteFoundationShell';

export const metadata: Metadata = {
  title: 'About Annya Corporate',
  description:
    'Learn about Annya Corporate Pvt. Ltd., our Hooghly offices in Rishra and Uttarpara, real estate developments, legal support, and home-finance advisory.',
};

export default function AboutPage() {
  return (
    <RouteFoundationShell
      currentPath="/about"
      eyebrow="Corporate Profile · Upcoming Dedicated Page"
      title="About Annya Corporate Pvt. Ltd."
      description="Annya Corporate Pvt. Ltd. delivers planned plotted residential developments, property consulting under Nijashree Awas, legal documentation support, and home-finance guidance across Hooghly and Greater Kolkata."
      plannedNotes={[
        'Dedicated leadership and corporate governance overview (Rishra Head Office & Uttarpara Corporate Office).',
        'Detailed real-estate, legal documentation, and home-loan advisory workflows.',
        'Verified architectural photography and corporate milestones supplied by Annya Corporate.',
      ]}
      primaryAction={{ label: 'Explore Dankuni Smart City', href: '/projects/dankuni-smart-city' }}
    />
  );
}
