import test from 'node:test';
import assert from 'node:assert/strict';
import {
  countActiveFilters,
  deriveProjectFacets,
  filterAndSortProjects,
  getAvailableSortOptions,
  INITIAL_PROJECT_FILTERS,
  paginateProjects,
} from './project-filters';
import type { ProjectRecord } from './project-types';

const SAMPLE_PROJECTS: ProjectRecord[] = [
  {
    id: 'p1',
    slug: 'river-links-konnagar',
    name: 'River Links',
    shortDescription: 'Ganga-facing apartments in Konnagar.',
    description: '7 blocks with 2 & 3 BHK residences.',
    location: 'Konnagar, Hooghly',
    category: 'Residential Apartments',
    status: 'ONGOING',
    coverImage: null,
    galleryImages: [],
    featured: true,
    displayOrder: 1,
    published: true,
    keywords: ['ganga', '2 bhk', '3 bhk'],
    enquiryInterest: 'nijashree-awas-river-links',
  },
  {
    id: 'p2',
    slug: 'upasana-chinsurah',
    name: 'Upasana',
    shortDescription: 'Ready-to-move flats in Chinsurah.',
    description: '1, 2 & 3 BHK residential flats.',
    location: 'Chinsurah, Hooghly',
    category: 'Residential Apartments',
    status: 'READY_TO_MOVE',
    coverImage: null,
    galleryImages: [],
    featured: false,
    displayOrder: 2,
    published: true,
    keywords: ['chuchura', 'flats'],
    enquiryInterest: 'residential-developments',
  },
  {
    id: 'p3',
    slug: 'crown-centelleo-konnagar',
    name: 'Crown Centelleo',
    shortDescription: 'Residential project in Konnagar.',
    description: 'Regional development in Konnagar.',
    location: 'Konnagar, Hooghly',
    category: 'Residential Developments',
    coverImage: null,
    galleryImages: [],
    featured: false,
    displayOrder: 3,
    published: true,
    keywords: ['konnagar'],
    enquiryInterest: 'residential-developments',
  },
];

test('deriveProjectFacets builds facets strictly from actual project records', () => {
  const facets = deriveProjectFacets(SAMPLE_PROJECTS);
  assert.deepEqual(
    facets.categories.map((c) => `${c.value}:${c.count}`),
    ['Residential Apartments:2', 'Residential Developments:1'],
  );
  assert.deepEqual(
    facets.locations.map((l) => `${l.value}:${l.count}`),
    ['Chinsurah, Hooghly:1', 'Konnagar, Hooghly:2'],
  );
  assert.deepEqual(
    facets.statuses.map((s) => `${s.value}:${s.label}:${s.count}`),
    ['ONGOING:Ongoing:1', 'READY_TO_MOVE:Ready to Move:1'],
  );
});

test('getAvailableSortOptions hides Newest when dates are absent and unlocks when present', () => {
  assert.deepEqual(
    getAvailableSortOptions(SAMPLE_PROJECTS).map((o) => o.value),
    ['featured', 'alphabetical'],
  );

  const datedProjects: ProjectRecord[] = [
    { ...SAMPLE_PROJECTS[0]!, createdAt: '2026-01-10T00:00:00.000Z' },
    ...SAMPLE_PROJECTS.slice(1),
  ];
  assert.deepEqual(
    getAvailableSortOptions(datedProjects).map((o) => o.value),
    ['featured', 'newest', 'alphabetical'],
  );
});

test('filterAndSortProjects combines search, category, location, status, and alphabetical sorting', () => {
  const konnagarApartments = filterAndSortProjects(SAMPLE_PROJECTS, {
    ...INITIAL_PROJECT_FILTERS,
    search: 'ganga',
    category: 'Residential Apartments',
    location: 'Konnagar, Hooghly',
    status: 'ONGOING',
  });
  assert.equal(konnagarApartments.length, 1);
  assert.equal(konnagarApartments[0]?.slug, 'river-links-konnagar');

  const alphabetical = filterAndSortProjects(SAMPLE_PROJECTS, {
    ...INITIAL_PROJECT_FILTERS,
    sort: 'alphabetical',
  });
  assert.deepEqual(
    alphabetical.map((p) => p.name),
    ['Crown Centelleo', 'River Links', 'Upasana'],
  );

  assert.equal(
    countActiveFilters({
      search: 'konnagar',
      category: 'Residential Apartments',
      location: 'all',
      status: 'ONGOING',
      sort: 'featured',
    }),
    3,
  );
});

test('paginateProjects slices visible items cleanly and calculates remaining count', () => {
  const pageOne = paginateProjects(SAMPLE_PROJECTS, 2);
  assert.equal(pageOne.items.length, 2);
  assert.equal(pageOne.totalCount, 3);
  assert.equal(pageOne.hasMore, true);
  assert.equal(pageOne.remainingCount, 1);

  const pageAll = paginateProjects(SAMPLE_PROJECTS, 6);
  assert.equal(pageAll.items.length, 3);
  assert.equal(pageAll.hasMore, false);
  assert.equal(pageAll.remainingCount, 0);
});
