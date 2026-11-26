import type { ContactEnquiryType } from '@annya/shared';

export interface CorporateServiceItem {
  index: string;
  id: string;
  category: string;
  title: string;
  summary: string;
  deliverables: readonly string[];
  iconName: 'building' | 'scale' | 'landmark' | 'compass';
}

export interface CorporateApproachStep {
  index: string;
  phaseLabel: string;
  title: string;
  description: string;
}

/**
 * Strictly verified capabilities and services of Annya Corporate Pvt. Ltd. & Nijashree Awas.
 * Contains zero invented founding dates, headcounts, awards, or unverified metrics.
 */
export const CORPORATE_SERVICES: readonly CorporateServiceItem[] = [
  {
    index: '01',
    id: 'real-estate-development',
    category: 'Core Development & Portfolio',
    title: 'Real Estate Development',
    summary:
      'Master-planned residential land plotting at our flagship Dankuni Smart City alongside regional apartment and mixed-use buildings curated through our real-estate arm Nijashree Awas.',
    deliverables: [
      'Flagship plotted community planning with clear plot demarcation & internal infrastructure',
      'Regional 1, 2 & 3 BHK residential apartment and commercial-residential offerings',
      'Coverage spanning Dankuni, Konnagar, Rishra, Uttarpara, Serampore, Bhadreswar & Chinsurah',
    ],
    iconName: 'building',
  },
  {
    index: '02',
    id: 'property-legal-assistance',
    category: 'Documentation & Compliance',
    title: 'Property-Related Legal Assistance',
    summary:
      'Dedicated legal guidance supporting property buyers and investors through ownership verification, due diligence, and clear agreement documentation.',
    deliverables: [
      'Title clarity and property documentation review prior to purchase commitment',
      'Structured coordination on sale agreements and registration milestones',
      'Municipal & RERA approval verification visibility where applicable',
    ],
    iconName: 'scale',
  },
  {
    index: '03',
    id: 'home-loan-assistance',
    category: 'Property Finance Advisory',
    title: 'Home Loan & Finance Assistance',
    summary:
      'Financial advisory connecting eligible residential buyers and property owners with home loans, construction finance, mortgage facilities, and loans against property.',
    deliverables: [
      'Home Loan guidance tailored to plotted land, under-construction, and ready-to-move flats',
      'Construction Finance, Repair/Renovation Loans & Loan Against Property advisory',
      'Comparative documentation readiness across lending institutions',
    ],
    iconName: 'landmark',
  },
  {
    index: '04',
    id: 'property-consulting',
    category: 'Client Advisory & Site Visits',
    title: 'Property Consulting & Guided Site Visits',
    summary:
      'Personalised advisory helping families and investors match location corridors, plot or flat configurations, and budgets with on-ground visits arranged through our Rishra and Uttarpara offices.',
    deliverables: [
      'Requirement-first consultation anchored in budget and family connectivity needs',
      'Coordinated site inspections at Dankuni Smart City and Hooghly developments',
      'Single-point responsiveness across enquiry, documentation, and possession timelines',
    ],
    iconName: 'compass',
  },
] as const;

export const CORPORATE_APPROACH_STEPS: readonly CorporateApproachStep[] = [
  {
    index: '01',
    phaseLabel: 'Requirement Listening',
    title: 'Understand Purpose Before Recommending Property',
    description:
      'Every consultation begins by listening to whether a client is planning an immediate family residence, a plotted land investment in Dankuni, or a mixed-use opportunity across Hooghly.',
  },
  {
    index: '02',
    phaseLabel: 'Ground Inspection',
    title: 'Verified Site Context & Clear Demarcation',
    description:
      'We prioritize transparent site walk-throughs, clear plot and unit specifications, and honest communication about infrastructure status and possession schedules.',
  },
  {
    index: '03',
    phaseLabel: 'Single-Window Advisory',
    title: 'Coordinated Legal & Home-Finance Clarity',
    description:
      'Property acquisition rarely ends at choosing a plot or apartment. Annya Corporate integrates legal documentation support and home-loan guidance so buyers navigate fewer fragmented handoffs.',
  },
  {
    index: '04',
    phaseLabel: 'Regional Continuity',
    title: 'Accessible Offices in Rishra & Uttarpara',
    description:
      'Operating physically from our Registered & Head Office in Rishra and Corporate Office in Uttarpara ensures clients can meet our teams directly across every milestone.',
  },
] as const;

export const CONTACT_ENQUIRY_TYPE_LABELS: Record<ContactEnquiryType, string> = {
  'real-estate-development': 'Real Estate Development (Plots & Apartments)',
  'property-legal-assistance': 'Property-Related Legal Assistance',
  'home-loan-assistance': 'Home Loan & Construction Finance Assistance',
  'site-visit-and-advisory': 'Site Visit & Property Consulting',
  'general-corporate-enquiry': 'General Corporate Enquiry',
};
