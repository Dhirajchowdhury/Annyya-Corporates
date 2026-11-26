import type { EnquiryProjectInterest, ProjectStatus } from '@annya/shared';
import { LOCAL_ASSETS } from '../../config/assets';
import { resolveProjectMediaAssets } from './project-media';
import type {
  FeaturedFlagshipBannerData,
  ProjectRecord,
  ProjectRepository,
  ProjectSpecificationItem,
} from './project-types';

interface VerifiedProjectSeed {
  id: string;
  slug: string;
  name: string;
  tagline?: string;
  shortDescription: string;
  description: string;
  location: string;
  addressLine?: string;
  category: string;
  status?: ProjectStatus;
  featured: boolean;
  displayOrder: number;
  published: boolean;
  highlights?: readonly string[];
  specifications?: readonly ProjectSpecificationItem[];
  keywords: readonly string[];
  enquiryInterest: EnquiryProjectInterest;
  fallbackCover?: {
    src: string;
    alt: string;
    caption?: string;
  } | null;
}

/**
 * Mandatory flagship banner metadata for Dankuni Smart City displayed at the top of /projects.
 * Kept strictly separate from the Other Projects catalogue grid so Dankuni is never duplicated
 * as an ordinary catalogue card.
 */
export const DANKUNI_BANNER_FEATURE: FeaturedFlagshipBannerData = {
  slug: 'dankuni-smart-city',
  label: 'Featured Project · Flagship Development',
  name: 'Dankuni Smart City',
  location: 'Dankuni, Hooghly, West Bengal – 712311 · Near NH-2 & Delhi World Public School',
  description:
    'Annya Corporate’s flagship plotted residential township offering clearly demarcated standard & corner residential plots (720 – 3,600 sq. ft.), 14 ft & 16 ft internal metal roads, 24/7 CCTV surveillance, natural ponds, and community wellness zones.',
  highlights: [
    '720 – 3,600 sq. ft. Plots',
    '14 & 16 ft Metal Roads',
    'Scheduled Possession: Dec 2027',
  ],
  ctaLabel: 'Explore Dankuni Smart City',
  href: '/projects/dankuni-smart-city',
  backgroundImageSrc: LOCAL_ASSETS.dankuni.heroPoster,
  backgroundImageAlt:
    'Aerial golden hour architectural perspective of Dankuni Smart City plotted community',
};

/**
 * Verified project records compiled strictly from Annya Corporate Pvt. Ltd. & Nijashree Awas
 * published references (annyacorporate.com). Missing fields (such as unconfirmed statuses or
 * unprovided site photography) are intentionally left undefined/null rather than fabricated.
 */
const VERIFIED_OTHER_PROJECT_SEEDS: readonly VerifiedProjectSeed[] = [
  {
    id: 'proj-river-links-konnagar',
    slug: 'river-links-konnagar',
    name: 'River Links',
    tagline: 'Ganga-Facing Residential Apartments in Konnagar',
    shortDescription:
      'Expansive Ganga-facing residential community along Panchu Dutta Ghat Lane in Konnagar, planned across 7 G+5 blocks with 2 & 3 BHK apartments and riverside lifestyle amenities.',
    description:
      'Located along Panchu Dutta Ghat Lane on the banks of the Ganges River in Konnagar, River Links is planned across 7 residential blocks (G+5) comprising around 340 units of 2 and 3 BHK apartments with possession expected around 2027. Planned community facilities include an AC community hall, hi-tech gym, kids’ pool, open-air café, jogging track, and indoor games.',
    location: 'Konnagar, Hooghly',
    addressLine: 'Panchu Dutta Ghat Lane, Konnagar, Hooghly, West Bengal',
    category: 'Residential Apartments',
    status: 'ONGOING',
    featured: true,
    displayOrder: 1,
    published: true,
    highlights: [
      '7 residential blocks (G+5) with approx. 340 units',
      '2 & 3 BHK Ganga-facing residential apartments',
      'AC community hall, gym, kids’ pool, jogging track & open-air café',
    ],
    specifications: [
      { label: 'Configuration', value: '2 & 3 BHK Apartments' },
      { label: 'Scale', value: '7 Blocks (G+5) · ~340 Units' },
      { label: 'Possession Target', value: 'Expected around 2027' },
      { label: 'Location Corridor', value: 'Panchu Dutta Ghat Lane, Konnagar' },
    ],
    keywords: [
      'river links',
      'konnagar',
      'ganga facing',
      '2 bhk',
      '3 bhk',
      'apartments',
      'nijashree awas',
      'panchu dutta ghat',
    ],
    enquiryInterest: 'nijashree-awas-river-links',
    fallbackCover: {
      src: LOCAL_ASSETS.projects.nijashreeRiverLinks,
      alt: 'Contemporary river-facing residential apartments and landscaped podium gardens representing River Links in Konnagar',
      caption: 'Architectural perspective representing River Links, Konnagar.',
    },
  },
  {
    id: 'proj-paroshi-nagar-konnagar',
    slug: 'paroshi-nagar-konnagar',
    name: 'Residential Building at Paroshi Nagar',
    tagline: 'RERA-Approved 1, 2 & 3 BHK Residences Near G.T. Road',
    shortDescription:
      'RERA-approved residential apartment development in Paroshi Nagar, Konnagar near G.T. Road, offering 1, 2 & 3 BHK configurations (~604 to 1,150 sq. ft. SBA) across roughly 63 Kattahs.',
    description:
      'Situated in Paroshi Nagar, Konnagar near G.T. Road and approximately 10 minutes from Konnagar Railway Station, this RERA-approved residential apartment project spans roughly 63 Kattahs of land with 316 planned apartments in 1, 2, and 3 BHK layouts ranging between 604 and 1,150 sq. ft. (SBA).',
    location: 'Konnagar, Hooghly',
    addressLine: 'Paroshi Nagar, Near G.T. Road, Konnagar, Hooghly, West Bengal',
    category: 'Residential Apartments',
    featured: true,
    displayOrder: 2,
    published: true,
    highlights: [
      'RERA-approved 316-apartment residential community across ~63 Kattahs',
      '1, 2 & 3 BHK layouts from 604 to 1,150 sq. ft. (SBA)',
      'Near G.T. Road · ~10 minutes from Konnagar Railway Station',
    ],
    specifications: [
      { label: 'Configuration', value: '1, 2 & 3 BHK Apartments' },
      { label: 'Unit Area Range', value: '604 – 1,150 sq. ft. (SBA)' },
      { label: 'Scale & Land', value: '316 Apartments across ~63 Kattahs' },
      { label: 'Registration', value: 'RERA Approved' },
    ],
    keywords: [
      'paroshi nagar',
      'konnagar',
      'gt road',
      'rera',
      '1 bhk',
      '2 bhk',
      '3 bhk',
      'nijashree awas',
    ],
    enquiryInterest: 'residential-developments',
    fallbackCover: null,
  },
  {
    id: 'proj-rishra-abasan',
    slug: 'rishra-abasan',
    name: 'Rishra Abasan',
    tagline: 'Municipality-Approved Residential Living in Rishra',
    shortDescription:
      'Residential development at 103/3 S.C. Aown Road, Rishra with site plan approved by Rishra Municipality, featuring landscaped gardens, playground, natural greenery, and security.',
    description:
      'Located at 103/3 S.C. Aown Road in Rishra, Hooghly (712248), Rishra Abasan carries a site plan approved by Rishra Municipality and is planned around landscaped gardens, children’s playground space, natural greenery, and residential campus security.',
    location: 'Rishra, Hooghly',
    addressLine: '103/3 S.C. Aown Road, Rishra, Hooghly, West Bengal – 712248',
    category: 'Residential Apartments',
    featured: true,
    displayOrder: 3,
    published: true,
    highlights: [
      'Site plan approved by Rishra Municipality',
      'Landscaped garden, playground & natural greenery',
      'Established residential address on S.C. Aown Road, Rishra',
    ],
    specifications: [
      { label: 'Municipal Approval', value: 'Rishra Municipality Site Plan Approved' },
      { label: 'Address', value: '103/3 S.C. Aown Road, Rishra – 712248' },
      { label: 'Key Amenities', value: 'Garden, Playground & Security' },
    ],
    keywords: [
      'rishra abasan',
      'rishra',
      'sc aown road',
      'municipality approved',
      'garden',
      'nijashree awas',
    ],
    enquiryInterest: 'residential-developments',
    fallbackCover: null,
  },
  {
    id: 'proj-upasana-chinsurah',
    slug: 'upasana-chinsurah',
    name: 'Upasana',
    tagline: 'Ready-to-Move 1, 2 & 3 BHK Flats in Chinsurah',
    shortDescription:
      'Ready-to-move residential apartment offering featuring 1, 2, and 3 BHK flats in the Chinsurah (Chuchura) residential belt under the Annya Corporate / Nijashree Awas portfolio.',
    description:
      'Positioned in Chinsurah (Chuchura), Hooghly, Upasana offers ready-to-move 1, 2, and 3 BHK residential flats supported by Annya Corporate’s property advisory, title documentation guidance, and home-finance facilitation.',
    location: 'Chinsurah, Hooghly',
    addressLine: 'Chinsurah (Chuchura), Hooghly, West Bengal',
    category: 'Residential Apartments',
    status: 'READY_TO_MOVE',
    featured: false,
    displayOrder: 4,
    published: true,
    highlights: [
      'Ready-to-move 1, 2 & 3 BHK residential flats',
      'Located in Chinsurah (Chuchura), Hooghly',
      'Documentation & home-loan assistance available',
    ],
    specifications: [
      { label: 'Configuration', value: '1, 2 & 3 BHK Flats' },
      { label: 'Availability', value: 'Ready to Move' },
      { label: 'Locality', value: 'Chinsurah (Chuchura), Hooghly' },
    ],
    keywords: [
      'upasana',
      'chinsurah',
      'chuchura',
      'ready to move',
      '1 bhk',
      '2 bhk',
      '3 bhk',
      'flats',
    ],
    enquiryInterest: 'residential-developments',
    fallbackCover: null,
  },
  {
    id: 'proj-shivam-primers-uttarpara',
    slug: 'shivam-primers-uttarpara',
    name: 'Shivam Primers',
    tagline: 'Residential Project in Uttarpara, Hooghly',
    shortDescription:
      'Residential development in Uttarpara, Hooghly listed within Annya Corporate and Nijashree Awas’s regional property portfolio.',
    description:
      'Shivam Primers is a residential development situated in Uttarpara, Hooghly—conveniently served by Annya Corporate’s Uttarpara Corporate Office on Dr. K. K. Ghosh Road with legal documentation and home-finance guidance.',
    location: 'Uttarpara, Hooghly',
    addressLine: 'Uttarpara, Hooghly, West Bengal',
    category: 'Residential Developments',
    featured: false,
    displayOrder: 5,
    published: true,
    highlights: [
      'Situated in the established Uttarpara residential belt',
      'Supported directly by Annya Corporate’s Uttarpara office',
    ],
    specifications: [
      { label: 'Region', value: 'Uttarpara, Hooghly' },
      { label: 'Portfolio Wing', value: 'Nijashree Awas · Annya Corporate' },
    ],
    keywords: ['shivam primers', 'uttarpara', 'hooghly', 'residential', 'nijashree awas'],
    enquiryInterest: 'residential-developments',
    fallbackCover: null,
  },
  {
    id: 'proj-vamika-abasan-bhadreswar',
    slug: 'vamika-abasan-bhadreswar',
    name: 'Vamika Abasan',
    tagline: 'Residential Development in Bhadreswar, Hooghly',
    shortDescription:
      'Regional residential housing development in Bhadreswar, Hooghly marketed and supported through Annya Corporate’s Nijashree Awas real-estate wing.',
    description:
      'Vamika Abasan extends Annya Corporate and Nijashree Awas’s residential footprint into Bhadreswar, Hooghly, offering homebuyers guided site visits, legal due diligence, and residential loan support.',
    location: 'Bhadreswar, Hooghly',
    addressLine: 'Bhadreswar, Hooghly, West Bengal',
    category: 'Residential Developments',
    featured: false,
    displayOrder: 6,
    published: true,
    highlights: [
      'Residential housing development in Bhadreswar, Hooghly',
      'Title verification & home-finance facilitation via Annya Corporate',
    ],
    specifications: [
      { label: 'Region', value: 'Bhadreswar, Hooghly' },
      { label: 'Portfolio Wing', value: 'Nijashree Awas · Annya Corporate' },
    ],
    keywords: ['vamika abasan', 'vamika', 'bhadreswar', 'hooghly', 'residential'],
    enquiryInterest: 'residential-developments',
    fallbackCover: null,
  },
  {
    id: 'proj-satyam-shivam-sundaram-serampore',
    slug: 'satyam-shivam-sundaram-serampore',
    name: 'Satyam Shivam Sundaram',
    tagline: 'Residential Development in Serampore, Hooghly',
    shortDescription:
      'Residential development in Serampore, Hooghly featured in the Annya Corporate / Nijashree Awas regional real-estate portfolio.',
    description:
      'Located in Serampore, Hooghly, Satyam Shivam Sundaram forms part of Annya Corporate Pvt. Ltd.’s regional residential offerings through Nijashree Awas, supported by accompanied site visits and property advisory.',
    location: 'Serampore, Hooghly',
    addressLine: 'Serampore, Hooghly, West Bengal',
    category: 'Residential Developments',
    featured: false,
    displayOrder: 7,
    published: true,
    highlights: [
      'Positioned in Serampore along the Hooghly urban corridor',
      'End-to-end transaction & documentation guidance',
    ],
    specifications: [
      { label: 'Region', value: 'Serampore, Hooghly' },
      { label: 'Portfolio Wing', value: 'Nijashree Awas · Annya Corporate' },
    ],
    keywords: ['satyam shivam sundaram', 'serampore', 'shrirampur', 'hooghly', 'residential'],
    enquiryInterest: 'residential-developments',
    fallbackCover: null,
  },
  {
    id: 'proj-crown-centelleo-konnagar',
    slug: 'crown-centelleo-konnagar',
    name: 'Crown Centelleo',
    tagline: 'Featured Residential Development in Konnagar',
    shortDescription:
      'Residential development in Konnagar, Hooghly listed within Annya Corporate and Nijashree Awas’s active regional portfolio.',
    description:
      'Crown Centelleo is a residential project in Konnagar, Hooghly featured under Annya Corporate’s Nijashree Awas wing, connecting homebuyers with residential unit options and financing guidance.',
    location: 'Konnagar, Hooghly',
    addressLine: 'Konnagar, Hooghly, West Bengal',
    category: 'Residential Developments',
    featured: false,
    displayOrder: 8,
    published: true,
    highlights: [
      'Featured residential project in Konnagar, Hooghly',
      'Guided property advisory & home loan support',
    ],
    specifications: [
      { label: 'Region', value: 'Konnagar, Hooghly' },
      { label: 'Portfolio Wing', value: 'Nijashree Awas · Annya Corporate' },
    ],
    keywords: ['crown centelleo', 'konnagar', 'hooghly', 'residential', 'nijashree awas'],
    enquiryInterest: 'residential-developments',
    fallbackCover: null,
  },
  {
    id: 'proj-shrirampur-mixed-use',
    slug: 'shrirampur-commercial-residential',
    name: 'Commercial & Residential Buildings (Shrirampur & Rishra)',
    tagline: 'Mixed-Use & Commercial-Residential Portfolio Offerings',
    shortDescription:
      'Multi-utility commercial and residential building developments across Shrirampur and Rishra curated under Annya Corporate’s regional portfolio.',
    description:
      'Complementing its residential townships and apartment developments, Annya Corporate Pvt. Ltd. and Nijashree Awas handle commercial and residential building opportunities in Shrirampur and Rishra, backed by commercial finance and legal advisory.',
    location: 'Shrirampur, Hooghly',
    addressLine: 'Shrirampur & Rishra Corridor, Hooghly, West Bengal',
    category: 'Commercial & Residential',
    featured: false,
    displayOrder: 9,
    published: true,
    highlights: [
      'Commercial & residential space options across Shrirampur and Rishra',
      'Supported by property consulting, legal & business-finance advisory',
    ],
    specifications: [
      { label: 'Use Type', value: 'Commercial & Residential Buildings' },
      { label: 'Corridor', value: 'Shrirampur & Rishra, Hooghly' },
    ],
    keywords: ['shrirampur', 'serampore', 'rishra', 'commercial', 'residential', 'mixed use'],
    enquiryInterest: 'residential-developments',
    fallbackCover: null,
  },
];

function hydrateProjectRecord(seed: VerifiedProjectSeed): ProjectRecord {
  const media = resolveProjectMediaAssets({
    projectId: seed.id,
    slug: seed.slug,
    projectName: seed.name,
    fallbackCover: seed.fallbackCover ?? null,
  });

  return {
    id: seed.id,
    slug: seed.slug,
    name: seed.name,
    tagline: seed.tagline,
    shortDescription: seed.shortDescription,
    description: seed.description,
    location: seed.location,
    addressLine: seed.addressLine,
    category: seed.category,
    status: seed.status,
    coverImage: media.coverImage,
    galleryImages: media.galleryImages,
    videos: media.videos,
    featured: seed.featured,
    displayOrder: seed.displayOrder,
    published: seed.published,
    highlights: seed.highlights,
    specifications: seed.specifications,
    keywords: seed.keywords,
    enquiryInterest: seed.enquiryInterest,
  };
}

export function createLocalProjectRepository(): ProjectRepository {
  return {
    async getFeaturedFlagship() {
      return DANKUNI_BANNER_FEATURE;
    },
    async listPublishedProjects() {
      return VERIFIED_OTHER_PROJECT_SEEDS.filter((seed) => seed.published)
        .map(hydrateProjectRecord)
        .sort((a, b) => a.displayOrder - b.displayOrder);
    },
    async getProjectBySlug(slug: string) {
      const normalized = slug.trim().toLowerCase();
      const match = VERIFIED_OTHER_PROJECT_SEEDS.find(
        (seed) => seed.published && seed.slug.toLowerCase() === normalized,
      );
      return match ? hydrateProjectRecord(match) : null;
    },
    async listProjectSlugs() {
      return VERIFIED_OTHER_PROJECT_SEEDS.filter((seed) => seed.published).map(
        (seed) => seed.slug,
      );
    },
  };
}

export async function getFeaturedFlagshipBanner(): Promise<FeaturedFlagshipBannerData> {
  return createLocalProjectRepository().getFeaturedFlagship();
}

export async function listCatalogueProjects(): Promise<readonly ProjectRecord[]> {
  return createLocalProjectRepository().listPublishedProjects();
}

export async function getCatalogueProjectBySlug(slug: string): Promise<ProjectRecord | null> {
  return createLocalProjectRepository().getProjectBySlug(slug);
}

export async function listCatalogueProjectSlugs(): Promise<readonly string[]> {
  return createLocalProjectRepository().listProjectSlugs();
}
