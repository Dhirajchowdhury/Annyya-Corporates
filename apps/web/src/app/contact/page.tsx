import type { Metadata } from 'next';
import { RouteFoundationShell } from '@/components/layout/RouteFoundationShell';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Connect with Annya Corporate Pvt. Ltd. offices in Rishra and Uttarpara, Hooghly or send an enquiry regarding Dankuni Smart City.',
};

export default function ContactPage() {
  return (
    <RouteFoundationShell
      currentPath="/contact"
      eyebrow="Offices & Enquiries · Upcoming Dedicated Page"
      title="Contact Annya Corporate Pvt. Ltd."
      description="Reach our teams at our Registered & Head Office in Rishra or Corporate Office in Uttarpara, call +91 83340 51001, or email info@annyacorporate.com."
      plannedNotes={[
        'Interactive OpenStreetMap views for Rishra, Uttarpara, and Dankuni Smart City.',
        'Direct Express API enquiry submission with CRM handoff boundary.',
        'Dedicated site-visit scheduling for Dankuni Smart City.',
      ]}
      primaryAction={{ label: 'Open Homepage Enquiry Form', href: '/#enquiry' }}
    />
  );
}
