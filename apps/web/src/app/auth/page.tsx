import type { Metadata } from 'next';
import { RouteFoundationShell } from '@/components/layout/RouteFoundationShell';

export const metadata: Metadata = {
  title: 'Customer Portal',
  description:
    'Customer authentication entry point reserved for future public customer features on Annya Corporate.',
};

export default function CustomerAuthPage() {
  return (
    <RouteFoundationShell
      currentPath="/auth"
      eyebrow="Customer Portal · Reserved Future Route"
      title="Customer Login & Registration"
      description="Customer authentication and saved-property accounts are intentionally deferred from Phase 2. No simulated login or fake account state is active."
      plannedNotes={[
        'Future customer sign-in and account registration once public portal scope is finalized.',
        'Header navigation architecture is already prepared for profile-based customer views.',
        'Strictly separated from Annya Corporate’s external CRM application.',
      ]}
      primaryAction={{ label: 'Explore Dankuni Smart City', href: '/projects/dankuni-smart-city' }}
    />
  );
}
