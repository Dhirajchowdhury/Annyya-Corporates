import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  getProjectAssetDirectoryMapping,
  resolveProjectMediaAssets,
} from './project-media';

test('resolveProjectMediaAssets auto-discovers per-project cover, gallery, and video assets', () => {
  const tempPublicRoot = mkdtempSync(path.join(os.tmpdir(), 'annya-proj-media-'));
  try {
    const slugDir = path.join(
      tempPublicRoot,
      'assets',
      'projects',
      'other-projects',
      'river-links-konnagar',
    );
    mkdirSync(slugDir, { recursive: true });
    writeFileSync(path.join(slugDir, 'gallery-02.jpg'), 'img2');
    writeFileSync(path.join(slugDir, 'cover.jpg'), 'cover');
    writeFileSync(path.join(slugDir, 'walkthrough.mp4'), 'vid');

    const resolved = resolveProjectMediaAssets({
      projectId: 'proj-river-links',
      slug: 'river-links-konnagar',
      projectName: 'River Links',
      publicRoot: tempPublicRoot,
    });

    assert.equal(
      resolved.coverImage?.src,
      '/assets/projects/other-projects/river-links-konnagar/cover.jpg',
    );
    assert.equal(resolved.galleryImages.length, 2);
    assert.equal(
      resolved.videos[0]?.src,
      '/assets/projects/other-projects/river-links-konnagar/walkthrough.mp4',
    );
  } finally {
    rmSync(tempPublicRoot, { recursive: true, force: true });
  }
});

test('resolveProjectMediaAssets falls back cleanly to verified fallback or null when unpopulated', () => {
  const tempPublicRoot = mkdtempSync(path.join(os.tmpdir(), 'annya-proj-empty-'));
  try {
    const emptyResult = resolveProjectMediaAssets({
      projectId: 'proj-rishra',
      slug: 'rishra-abasan',
      projectName: 'Rishra Abasan',
      publicRoot: tempPublicRoot,
    });
    assert.equal(emptyResult.coverImage, null);
    assert.equal(emptyResult.galleryImages.length, 0);

    const mapping = getProjectAssetDirectoryMapping('rishra-abasan');
    assert.equal(mapping.sourceAssetsDir, 'Assets/projects/other-projects/rishra-abasan');
    assert.equal(
      mapping.publicAssetsDir,
      'apps/web/public/assets/projects/other-projects/rishra-abasan',
    );
  } finally {
    rmSync(tempPublicRoot, { recursive: true, force: true });
  }
});
