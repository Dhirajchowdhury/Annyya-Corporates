import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { LOCAL_ASSETS } from '../config/assets.js';
import { discoverDankuniMediaAssets, discoverLocalMediaAssets } from './media.js';

describe('discoverLocalMediaAssets', () => {
  it('falls back cleanly to static poster and null video/logo when optional media is absent', () => {
    const tempPublic = mkdtempSync(path.join(tmpdir(), 'annya-media-empty-'));
    try {
      const assets = discoverLocalMediaAssets(tempPublic);
      assert.equal(assets.heroVideoMp4Src, null);
      assert.equal(assets.heroVideoWebmSrc, null);
      assert.equal(assets.brandLogoSrc, null);
      assert.equal(assets.heroPosterSrc, LOCAL_ASSETS.hero.poster);
    } finally {
      rmSync(tempPublic, { recursive: true, force: true });
    }
  });

  it('detects supplied hero video and brand logo files when placed under public/assets', () => {
    const tempPublic = mkdtempSync(path.join(tmpdir(), 'annya-media-full-'));
    try {
      mkdirSync(path.join(tempPublic, 'assets', 'hero'), { recursive: true });
      mkdirSync(path.join(tempPublic, 'assets', 'branding'), { recursive: true });
      writeFileSync(path.join(tempPublic, 'assets', 'hero', 'hero-video.mp4'), 'mock-mp4');
      writeFileSync(path.join(tempPublic, 'assets', 'hero', 'hero-video.webm'), 'mock-webm');
      writeFileSync(path.join(tempPublic, 'assets', 'branding', 'logo.png'), 'mock-png');

      const assets = discoverLocalMediaAssets(tempPublic);
      assert.equal(assets.heroVideoMp4Src, '/assets/hero/hero-video.mp4');
      assert.equal(assets.heroVideoWebmSrc, '/assets/hero/hero-video.webm');
      assert.equal(assets.brandLogoSrc, '/assets/branding/logo.png');
    } finally {
      rmSync(tempPublic, { recursive: true, force: true });
    }
  });
});

describe('discoverDankuniMediaAssets', () => {
  it('uses Dankuni architectural poster when project video is absent', () => {
    const tempPublic = mkdtempSync(path.join(tmpdir(), 'annya-dankuni-empty-'));
    try {
      const assets = discoverDankuniMediaAssets(tempPublic);
      assert.equal(assets.heroVideoMp4Src, null);
      assert.equal(assets.heroVideoWebmSrc, null);
      assert.equal(assets.heroPosterSrc, LOCAL_ASSETS.dankuni.heroPoster);
    } finally {
      rmSync(tempPublic, { recursive: true, force: true });
    }
  });

  it('activates Dankuni hero video when supplied under public/assets/projects/dankuni-smart-city', () => {
    const tempPublic = mkdtempSync(path.join(tmpdir(), 'annya-dankuni-full-'));
    try {
      mkdirSync(path.join(tempPublic, 'assets', 'projects', 'dankuni-smart-city'), {
        recursive: true,
      });
      writeFileSync(
        path.join(tempPublic, 'assets', 'projects', 'dankuni-smart-city', 'hero-video.mp4'),
        'mock-dankuni-mp4',
      );

      const assets = discoverDankuniMediaAssets(tempPublic);
      assert.equal(
        assets.heroVideoMp4Src,
        '/assets/projects/dankuni-smart-city/hero-video.mp4',
      );
      assert.equal(assets.heroVideoWebmSrc, null);
    } finally {
      rmSync(tempPublic, { recursive: true, force: true });
    }
  });
});
