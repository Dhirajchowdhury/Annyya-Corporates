import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getCatalogueProjectBySlug,
  getFeaturedFlagshipBanner,
  listCatalogueProjectSlugs,
  listCatalogueProjects,
} from './project-data';

test('catalogue excludes Dankuni Smart City from ordinary grid and exposes flagship banner separately', async () => {
  const banner = await getFeaturedFlagshipBanner();
  assert.equal(banner.slug, 'dankuni-smart-city');
  assert.equal(banner.href, '/projects/dankuni-smart-city');

  const projects = await listCatalogueProjects();
  assert.ok(projects.length >= 8);
  assert.equal(
    projects.some((project) => project.slug === 'dankuni-smart-city'),
    false,
  );
});

test('getCatalogueProjectBySlug resolves valid slugs and returns null for invalid slugs', async () => {
  const slugs = await listCatalogueProjectSlugs();
  assert.ok(slugs.includes('river-links-konnagar'));

  const riverLinks = await getCatalogueProjectBySlug('river-links-konnagar');
  assert.ok(riverLinks);
  assert.equal(riverLinks.name, 'River Links');
  assert.equal(riverLinks.location, 'Konnagar, Hooghly');

  const missing = await getCatalogueProjectBySlug('non-existent-slug-check');
  assert.equal(missing, null);
});
