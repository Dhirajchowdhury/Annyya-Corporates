import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { computeActiveSectionId, wrapGalleryIndex } from './dankuni-navigation.js';

describe('computeActiveSectionId', () => {
  const sections = [
    { id: 'overview', top: 650 },
    { id: 'location', top: 1400 },
    { id: 'amenities', top: 2200 },
    { id: 'gallery', top: 3000 },
    { id: 'why-choose', top: 3800 },
    { id: 'contact', top: 4500 },
  ] as const;

  it('defaults to the first section before reaching its top', () => {
    assert.equal(computeActiveSectionId(sections, 0, 140), 'overview');
  });

  it('tracks the deepest section whose top has crossed the sticky header offset', () => {
    assert.equal(computeActiveSectionId(sections, 1300, 140), 'location');
    assert.equal(computeActiveSectionId(sections, 2900, 140), 'gallery');
    assert.equal(computeActiveSectionId(sections, 4600, 140), 'contact');
  });

  it('returns null for an empty section list', () => {
    assert.equal(computeActiveSectionId([], 500, 140), null);
  });
});

describe('wrapGalleryIndex', () => {
  it('cycles forward and backward cleanly across bounds', () => {
    assert.equal(wrapGalleryIndex(0, -1, 5), 4);
    assert.equal(wrapGalleryIndex(4, 1, 5), 0);
    assert.equal(wrapGalleryIndex(2, 1, 5), 3);
    assert.equal(wrapGalleryIndex(2, -1, 5), 1);
  });

  it('handles empty gallery safely', () => {
    assert.equal(wrapGalleryIndex(0, 1, 0), 0);
  });
});
