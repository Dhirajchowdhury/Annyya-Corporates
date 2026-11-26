import { existsSync } from 'node:fs';
import path from 'node:path';
import { LOCAL_ASSETS } from '../config/assets';

export interface DiscoveredMediaAssets {
  heroVideoMp4Src: string | null;
  heroVideoWebmSrc: string | null;
  heroPosterSrc: string;
  brandLogoSrc: string | null;
}

export interface DiscoveredDankuniMediaAssets {
  heroVideoMp4Src: string | null;
  heroVideoWebmSrc: string | null;
  heroPosterSrc: string;
  brandLogoSrc: string | null;
}

function publicFileExists(publicRoot: string, webRelativePath: string): boolean {
  const sanitized = webRelativePath.replace(/^\/+/, '');
  const candidate = path.join(publicRoot, sanitized);
  return existsSync(candidate);
}

function findBrandLogo(publicRoot: string): string | null {
  const logoCandidates = [
    '/assets/branding/logo.svg',
    '/assets/branding/logo.png',
    '/assets/branding/logo.webp',
  ];
  return logoCandidates.find((candidate) => publicFileExists(publicRoot, candidate)) ?? null;
}

/**
 * Inspects public/assets on the server so optional client-supplied video
 * and official logo files activate automatically without generating 404 console noise
 * while source media is still being supplied.
 */
export function discoverLocalMediaAssets(
  publicRoot = path.join(process.cwd(), 'public'),
): DiscoveredMediaAssets {
  const heroVideoMp4Src = publicFileExists(publicRoot, LOCAL_ASSETS.hero.defaultVideoMp4)
    ? LOCAL_ASSETS.hero.defaultVideoMp4
    : null;
  const heroVideoWebmSrc = publicFileExists(publicRoot, LOCAL_ASSETS.hero.defaultVideoWebm)
    ? LOCAL_ASSETS.hero.defaultVideoWebm
    : null;

  return {
    heroVideoMp4Src,
    heroVideoWebmSrc,
    heroPosterSrc: LOCAL_ASSETS.hero.poster,
    brandLogoSrc: findBrandLogo(publicRoot),
  };
}

/**
 * Discovers project-specific hero video files for Dankuni Smart City,
 * falling back cleanly to the architectural township poster without 404 requests.
 */
export function discoverDankuniMediaAssets(
  publicRoot = path.join(process.cwd(), 'public'),
): DiscoveredDankuniMediaAssets {
  const heroVideoMp4Src = publicFileExists(publicRoot, LOCAL_ASSETS.dankuni.defaultVideoMp4)
    ? LOCAL_ASSETS.dankuni.defaultVideoMp4
    : null;
  const heroVideoWebmSrc = publicFileExists(publicRoot, LOCAL_ASSETS.dankuni.defaultVideoWebm)
    ? LOCAL_ASSETS.dankuni.defaultVideoWebm
    : null;

  return {
    heroVideoMp4Src,
    heroVideoWebmSrc,
    heroPosterSrc: LOCAL_ASSETS.dankuni.heroPoster,
    brandLogoSrc: findBrandLogo(publicRoot),
  };
}
