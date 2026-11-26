import type { EnquiryProjectInterest } from '@annya/shared';

export interface NavItem {
  label: string;
  href: string;
}

export interface ProjectHighlight {
  slug: string;
  title: string;
  location: string;
  category: string;
  statusLabel: string;
  isFlagship: boolean;
  summary: string;
  highlights: readonly string[];
  imageSrc: string;
  imageAlt: string;
  href: string;
}

export interface WhyChoosePillar {
  index: string;
  title: string;
  summary: string;
  detail: string;
}

export const COMPANY_INFO = {
  brandName: 'Annya Corporate',
  legalName: 'Annya Corporate Pvt. Ltd.',
  realEstateWing: 'Nijashree Awas',
  websiteUrl: 'https://www.annyacorporate.com',
  email: 'info@annyacorporate.com',
  primaryPhone: '+91 83340 51001',
  phones: ['+91 83340 51001', '+91 87778 22478', '+91 82407 56719'] as const,
  whatsappNumber: '+91 83340 51001',
  whatsappHref: 'https://wa.me/918334051001',
  offices: [
    {
      id: 'rishra-head-office',
      title: 'Registered & Head Office',
      shortLabel: 'Rishra Head Office',
      address:
        '9, Chandi Charan Banerjee Bye Lane (Near Bidhan Chandra College), Rishra, Hooghly, West Bengal – 712248',
      locality: 'Rishra, Hooghly',
      landmark: 'Near Bidhan Chandra College, Rishra (712248)',
      osmSearchHref:
        'https://www.openstreetmap.org/search?query=9%20Chandi%20Charan%20Banerjee%20Bye%20Lane%2C%20Rishra%2C%20Hooghly%2C%20West%20Bengal%20712248',
    },
    {
      id: 'uttarpara-corporate-office',
      title: 'Corporate Office',
      shortLabel: 'Uttarpara Corporate Office',
      address:
        '8/25, Dr. K. K. Ghosh Road, P.S. – Uttarpara, Hooghly, West Bengal – 712232',
      locality: 'Uttarpara, Hooghly',
      landmark: 'Dr. K. K. Ghosh Road, P.S. Uttarpara (712232)',
      osmSearchHref:
        'https://www.openstreetmap.org/search?query=Dr.%20K.%20K.%20Ghosh%20Road%2C%20Uttarpara%2C%20Hooghly%2C%20West%20Bengal%20712232',
    },
  ] as const,
  businessHours: [
    {
      days: 'Monday, Thursday, Friday & Sunday',
      hours: '10:00 AM – 7:30 PM',
    },
    {
      days: 'Tuesday, Wednesday & Saturday',
      hours: '10:00 AM – 7:00 PM',
    },
  ] as const,
  socials: [
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/annyacorporate/',
    },
    {
      label: 'Facebook',
      href: 'https://www.facebook.com/profile.php?id=61554818729824',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/company/nijashree-awas/',
    },
    {
      label: 'YouTube',
      href: 'https://www.youtube.com/channel/UC2JQsR4C5pEoKhhXbLv-Ihg',
    },
  ] as const,
} as const;

export const HEADER_NAV = {
  primaryLinks: [
    { label: 'Home', href: '/' },
    { label: 'About Annya', href: '/about' },
    { label: 'Contact Us', href: '/contact' },
  ] as const,
  projectsDropdown: [
    {
      id: 'dankuni-smart-city',
      label: 'Dankuni Smart City',
      description: 'Flagship plotted residential development in Hooghly',
      href: '/projects/dankuni-smart-city',
      isFlagship: true,
    },
    {
      id: 'other-projects',
      label: 'Other Projects',
      description: 'Explore our broader residential & regional portfolio',
      href: '/projects',
      isFlagship: false,
    },
  ] as const,
  authLinks: {
    login: { label: 'Login', href: '/auth?mode=login' },
    signup: { label: 'Sign Up', href: '/auth?mode=signup' },
  } as const,
} as const;

export const DANKUNI_SMART_CITY = {
  slug: 'dankuni-smart-city',
  title: 'Dankuni Smart City',
  subtitle: 'Planned Residential Land Plotting Development in Dankuni, Hooghly',
  locationSummary: 'Dankuni, Hooghly, West Bengal · Near Durgapur Expressway (NH-2) & Delhi World Public School',
  plotRange: '720 – 3,600 sq. ft. Residential Plots',
  possessionTarget: 'Scheduled Possession: December 2027',
  overview:
    'Annya Corporate’s flagship plotted residential development in Dankuni brings structured urban infrastructure, clear plot demarcation, and calm green living along one of Hooghly’s most connected growth corridors.',
  amenities: [
    'Wide paved internal metal roads with street lighting',
    'Clear plot demarcation and planned drainage network',
    '24/7 security surveillance and gated campus access',
    'Natural water bodies, landscaped greens & yoga/meditation zone',
    'Dedicated jogging track, children’s play area & multipurpose court',
    'Electricity infrastructure ready for residential construction',
  ] as const,
  href: '/projects/dankuni-smart-city',
} as const;

export const FEATURED_PROJECTS: readonly ProjectHighlight[] = [
  {
    slug: 'dankuni-smart-city',
    title: 'Dankuni Smart City',
    location: 'Dankuni, Hooghly',
    category: 'Flagship Plotted Township',
    statusLabel: 'Flagship Development',
    isFlagship: true,
    summary:
      'Flagship residential land plotting community near Durgapur Expressway (NH-2) and Delhi World Public School, planned with wide metal roads, natural ponds, 24/7 CCTV security, and recreation zones.',
    highlights: [
      'Plots ranging from 720 to 3,600 sq. ft.',
      'Near Durgapur Expressway (NH-2)',
      'Jogging track, meditation park & multipurpose court',
    ],
    imageSrc: '/assets/projects/dankuni-smart-city/avenue-highlight.jpg',
    imageAlt:
      'Illuminated gated boulevard and landscaped park promenade representing Dankuni Smart City',
    href: '/projects/dankuni-smart-city',
  },
  {
    slug: 'nijashree-awas-river-links',
    title: 'Nijashree Awas – River Links & Regional Developments',
    location: 'Konnagar · Rishra · Uttarpara · Shrirampur',
    category: 'Residential & Commercial Portfolio',
    statusLabel: 'Regional Portfolio',
    isFlagship: false,
    summary:
      'Through its real-estate arm Nijashree Awas, Annya Corporate connects homebuyers and investors with residential apartments and developments including River Links in Konnagar, Rishra Abasan, and Shivam Primers in Uttarpara.',
    highlights: [
      '2 & 3 BHK riverside residential residences in Konnagar',
      'Coverage across Rishra, Konnagar, Uttarpara & Bhadreswar',
      'End-to-end legal documentation & home loan support',
    ],
    imageSrc: '/assets/projects/other-projects/nijashree-river-links.jpg',
    imageAlt:
      'Contemporary river-facing residential apartments and landscaped podium gardens in Hooghly',
    href: '/projects',
  },
] as const;

export const REAL_ESTATE_SERVICES = [
  {
    title: 'Plotted & Residential Developments',
    detail:
      'Structured land plotting and residential housing developments across Dankuni, Konnagar, Rishra, Uttarpara, and Shrirampur.',
  },
  {
    title: 'Property Consulting & Legal Support',
    detail:
      'Guidance through title due diligence, property documentation, and transparent transaction coordination.',
  },
  {
    title: 'Home Loans & Construction Finance',
    detail:
      'Advisory assistance for Home Loans, Loans Against Property, Mortgages, and Construction Finance alongside your property acquisition.',
  },
] as const;

export const WHY_CHOOSE_PILLARS: readonly WhyChoosePillar[] = [
  {
    index: '01',
    title: 'We Listen First',
    summary: 'Client-aligned planning',
    detail:
      'Every engagement starts by understanding your family’s residential priorities, budget structure, and long-term investment horizon before recommending a plot or property.',
  },
  {
    index: '02',
    title: 'Integrated Legal & Loan Guidance',
    summary: 'Single-window clarity',
    detail:
      'Beyond land and apartments, Annya Corporate supports clients with legal documentation review and structured Home Loan or Construction Finance coordination.',
  },
  {
    index: '03',
    title: 'Deep Hooghly Corridor Presence',
    summary: 'Rishra, Uttarpara & Dankuni',
    detail:
      'With offices in Rishra and Uttarpara and developments spanning Dankuni to Konnagar, our teams remain accessible on the ground before and after acquisition.',
  },
  {
    index: '04',
    title: 'Personal Attention & Accountability',
    summary: 'Human-touch execution',
    detail:
      'We treat every home and plot purchase as a personal milestone—prioritizing clear communication, timely project updates, and practical value.',
  },
] as const;

export const ENQUIRY_PROJECT_LABELS: Record<EnquiryProjectInterest, string> = {
  'dankuni-smart-city': 'Dankuni Smart City (Flagship Plotted Township)',
  'nijashree-awas-river-links': 'Nijashree Awas – River Links (Konnagar)',
  'residential-developments': 'Other Regional Projects (Rishra / Uttarpara / Shrirampur)',
  'property-consulting-and-loans': 'Property Consulting, Legal & Home Loan Support',
  'general-corporate-enquiry': 'General Corporate Enquiry',
};
