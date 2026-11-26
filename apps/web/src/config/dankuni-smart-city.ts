import { LOCAL_ASSETS } from './assets';

export interface DankuniNavItem {
  id: 'overview' | 'location' | 'amenities' | 'gallery' | 'why-choose' | 'contact';
  label: string;
}

export interface ProjectMediaItem {
  id: string;
  projectSlug: 'dankuni-smart-city';
  category: 'Masterplan' | 'Plots & Roads' | 'Nature & Water' | 'Recreation' | 'Entrance & Boulevard';
  title: string;
  caption: string;
  alt: string;
  src: string;
  aspectRatio: '16:9' | '4:3';
  isPlaceholder: boolean;
  sortOrder: number;
}

export interface DankuniAmenityItem {
  id: string;
  category: 'Infrastructure' | 'Security & Utilities' | 'Nature & Wellness' | 'Community & Sports';
  title: string;
  detail: string;
  iconName:
    | 'road'
    | 'compass'
    | 'shield'
    | 'zap'
    | 'trees'
    | 'sparkles'
    | 'footprints'
    | 'trophy'
    | 'users';
}

export interface DankuniAdvantageItem {
  index: string;
  category: string;
  title: string;
  detail: string;
}

export const DANKUNI_SECTION_NAV: readonly DankuniNavItem[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'location', label: 'Location & Connectivity' },
  { id: 'amenities', label: 'Amenities & Facilities' },
  { id: 'gallery', label: 'Project Gallery' },
  { id: 'why-choose', label: 'Why Choose Us' },
  { id: 'contact', label: 'Contact Us' },
] as const;

export const DANKUNI_PROJECT_PROFILE = {
  slug: 'dankuni-smart-city' as const,
  title: 'Dankuni Smart City',
  developer: 'Annya Corporate Pvt. Ltd.',
  realEstateArm: 'Nijashree Awas',
  tagline: 'Flagship Residential Plotted Community in Dankuni, Hooghly',
  heroHeadline: 'Planned Residential Plots Anchored Along the Dankuni Growth Corridor',
  heroDescription:
    'Developed by Annya Corporate Pvt. Ltd., Dankuni Smart City pairs clearly demarcated residential land plots (720 to 3,600 sq. ft.) with wide internal metal roads, 24/7 CCTV security, natural water bodies, and green recreation zones near the Durgapur Expressway (NH-2).',
  locationIndicator: 'Dankuni, Hooghly, West Bengal – 712311 · Near NH-2 & Delhi World Public School',
  corridorAddress:
    'Baluhati – Chanditala Road Corridor, Dankuni, Hooghly, West Bengal – 712311',
  plotRange: '720 – 3,600 sq. ft.',
  plotTypes: 'Standard & Corner Residential Plots',
  possessionTarget: 'December 2027',
  roadWidths: '14 ft & 16 ft Internal Metal Roads',
  osmSearchHref:
    'https://www.openstreetmap.org/search?query=Dankuni%2C%20Hooghly%2C%20West%20Bengal%20712311',
} as const;

export const DANKUNI_OVERVIEW_FACTS = [
  {
    label: 'Development Type',
    value: 'Residential Land Plotting',
    note: 'Standard & corner residential plots with boundary demarcation',
  },
  {
    label: 'Verified Plot Sizes',
    value: '720 – 3,600 sq. ft.',
    note: 'Flexible residential configurations tailored to homebuilding plans',
  },
  {
    label: 'Location Corridor',
    value: 'Dankuni, Hooghly (712311)',
    note: 'Near Durgapur Expressway (NH-2) & Baluhati – Chanditala Road',
  },
  {
    label: 'Scheduled Possession',
    value: 'December 2027',
    note: 'Structured campus infrastructure & utility rollout milestone',
  },
] as const;

export const DANKUNI_CONNECTIVITY_POINTS = [
  {
    category: 'Highway Corridor',
    title: 'Durgapur Expressway (NH-2)',
    detail:
      'Located near the Durgapur Expressway (NH-2) corridor connecting Dankuni to Greater Kolkata, Howrah, and the Hooghly industrial-residential belt.',
  },
  {
    category: 'Education Landmark',
    title: 'Delhi World Public School',
    detail:
      'Positioned in proximity to Delhi World Public School, making daily school commutes practical for resident families.',
  },
  {
    category: 'Local Civic Corridor',
    title: 'Baluhati – Chanditala Road',
    detail:
      'Accessible via the Baluhati – Chanditala Road belt (Dankuni, Hooghly – 712311), near Ekloky Samaj Kalyan Samiti.',
  },
  {
    category: 'Healthcare Access',
    title: 'Orchid Hospital & Diagnostics',
    detail:
      'Supported by established regional medical and diagnostic access in the Dankuni healthcare catchment.',
  },
] as const;

export const DANKUNI_AMENITIES: readonly DankuniAmenityItem[] = [
  {
    id: 'metal-roads',
    category: 'Infrastructure',
    title: '14 ft & 16 ft Internal Metal Roads',
    detail:
      'Wide paved internal road network engineered for comfortable residential vehicle movement and clear plot access.',
    iconName: 'road',
  },
  {
    id: 'plot-demarcation',
    category: 'Infrastructure',
    title: 'Plot Demarcation & Planned Drainage',
    detail:
      'Individual plot boundary demarcation paired with a campus-wide drainage network and internal street lighting.',
    iconName: 'compass',
  },
  {
    id: 'cctv-security',
    category: 'Security & Utilities',
    title: '24/7 Security & CCTV Surveillance',
    detail:
      'Perimeter campus boundary supported by round-the-clock security oversight and CCTV camera monitoring.',
    iconName: 'shield',
  },
  {
    id: 'electricity-supply',
    category: 'Security & Utilities',
    title: 'Electricity Supply Infrastructure',
    detail:
      'Planned electrical distribution lines and street illumination supporting future residential construction.',
    iconName: 'zap',
  },
  {
    id: 'natural-ponds',
    category: 'Nature & Wellness',
    title: 'Natural Ponds & Landscaped Greens',
    detail:
      'Preserved natural water bodies integrated with open green spaces and shaded outdoor seating areas.',
    iconName: 'trees',
  },
  {
    id: 'yoga-meditation',
    category: 'Nature & Wellness',
    title: 'Yoga & Meditation Zone',
    detail:
      'Dedicated calm outdoor zone landscaped for daily morning yoga, breathing, and quiet relaxation.',
    iconName: 'sparkles',
  },
  {
    id: 'jogging-track',
    category: 'Community & Sports',
    title: 'Dedicated Jogging Track',
    detail:
      'Paved walking and jogging loop winding beside the landscaped greens and community water body.',
    iconName: 'footprints',
  },
  {
    id: 'sports-courts',
    category: 'Community & Sports',
    title: 'Badminton & Multipurpose Courts',
    detail:
      'Outdoor badminton and multipurpose court facilities designed for community recreation across age groups.',
    iconName: 'trophy',
  },
  {
    id: 'family-zones',
    category: 'Community & Sports',
    title: 'Children’s Play Area & Senior Seating',
    detail:
      'Safe outdoor play lawn for children alongside shaded senior citizen sitting zones for community life.',
    iconName: 'users',
  },
] as const;

export const DANKUNI_GALLERY_MEDIA: readonly ProjectMediaItem[] = [
  {
    id: 'dsc-media-01',
    projectSlug: 'dankuni-smart-city',
    category: 'Masterplan',
    title: 'Aerial Township Perspective & Central Pond',
    caption:
      'Illustrative architectural concept showing plotted sectors, wide internal metal roads, landscaped boundary, and preserved central pond.',
    alt: 'Aerial golden hour architectural perspective of gated residential plots surrounding a tranquil pond',
    src: LOCAL_ASSETS.dankuni.heroPoster,
    aspectRatio: '16:9',
    isPlaceholder: true,
    sortOrder: 1,
  },
  {
    id: 'dsc-media-02',
    projectSlug: 'dankuni-smart-city',
    category: 'Entrance & Boulevard',
    title: 'Gated Boulevard & Illuminated Avenue',
    caption:
      'Illustrative evening view of the gated campus entry, illuminated street lights, and waterside promenade.',
    alt: 'Illuminated gated boulevard and landscaped park promenade representing Dankuni Smart City',
    src: LOCAL_ASSETS.dankuni.avenueHighlight,
    aspectRatio: '16:9',
    isPlaceholder: true,
    sortOrder: 2,
  },
  {
    id: 'dsc-media-03',
    projectSlug: 'dankuni-smart-city',
    category: 'Plots & Roads',
    title: '14–16 ft Internal Roads & Plot Demarcation',
    caption:
      'Illustrative street view highlighting wide paved metal roads, kerb lines, street lights, and clearly demarcated plots.',
    alt: 'Eye-level view of paved residential avenue lined with street lights, trees, and demarcated plots',
    src: LOCAL_ASSETS.dankuni.demarcatedPlots,
    aspectRatio: '4:3',
    isPlaceholder: true,
    sortOrder: 3,
  },
  {
    id: 'dsc-media-04',
    projectSlug: 'dankuni-smart-city',
    category: 'Nature & Water',
    title: 'Natural Pond, Jogging Track & Senior Seating',
    caption:
      'Illustrative waterside walkway featuring brick jogging paths, natural greenery, and shaded senior citizen benches.',
    alt: 'Natural township pond bordered by red-brick jogging track and shaded seating benches',
    src: LOCAL_ASSETS.dankuni.naturalPondPark,
    aspectRatio: '4:3',
    isPlaceholder: true,
    sortOrder: 4,
  },
  {
    id: 'dsc-media-05',
    projectSlug: 'dankuni-smart-city',
    category: 'Recreation',
    title: 'Yoga Pavilion, Badminton Court & Play Lawn',
    caption:
      'Illustrative recreation cluster combining the yoga and meditation pavilion, badminton court, and children’s play area.',
    alt: 'Township wellness plaza featuring yoga pavilion, badminton court, and landscaped children play area',
    src: LOCAL_ASSETS.dankuni.wellnessCourt,
    aspectRatio: '4:3',
    isPlaceholder: true,
    sortOrder: 5,
  },
] as const;

export const DANKUNI_WHY_CHOOSE: readonly DankuniAdvantageItem[] = [
  {
    index: '01',
    category: 'Connectivity & Growth Belt',
    title: 'Strategic NH-2 & Dankuni Proximity',
    detail:
      'Set in Dankuni (Hooghly – 712311) near the Durgapur Expressway (NH-2) and Delhi World Public School, offering convenient access toward Kolkata and the wider Hooghly corridor.',
  },
  {
    index: '02',
    category: 'Flexible Plot Selection',
    title: '720 to 3,600 sq. ft. Standard & Corner Plots',
    detail:
      'Choose from demarcated standard or corner residential plots across a versatile size range suited to independent family homes or phased long-term construction.',
  },
  {
    index: '03',
    category: 'Ready Infrastructure Standards',
    title: '14–16 ft Roads, Drainage, Power & Security',
    detail:
      'Planned with paved internal metal roads, street lighting, campus drainage, electricity infrastructure, boundary walls, and 24/7 CCTV surveillance.',
  },
  {
    index: '04',
    category: 'Balanced Community Living',
    title: 'Natural Ponds, Wellness & Play Zones',
    detail:
      'Everyday livability is built into the site plan through natural water bodies, a jogging track, yoga zone, multipurpose & badminton courts, children’s play area, and senior seating.',
  },
  {
    index: '05',
    category: 'Developer Accountability',
    title: 'Direct Hooghly Office & Legal-Loan Support',
    detail:
      'Backed by Annya Corporate Pvt. Ltd. and Nijashree Awas with ground-level offices in Rishra and Uttarpara, transparent title documentation guidance, and home-finance facilitation.',
  },
] as const;

export const DANKUNI_PLOT_SIZE_OPTIONS = [
  { value: '720-1080', label: '720 – 1,080 sq. ft. (Compact Standard Plot)' },
  { value: '1081-1800', label: '1,081 – 1,800 sq. ft. (Mid-Size Residential Plot)' },
  { value: '1801-3600', label: '1,801 – 3,600 sq. ft. (Large / Corner Plot Option)' },
  { value: 'advisory', label: 'Need Plot Size & Site Visit Guidance' },
] as const;
