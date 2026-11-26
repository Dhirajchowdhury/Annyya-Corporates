import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import type { ProjectMediaAsset } from './project-types';

const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif']);
const VIDEO_EXTENSIONS = new Set(['.mp4', '.webm']);

export interface ProjectAssetDirectoryMapping {
  sourceAssetsDir: string;
  publicAssetsDir: string;
  publicWebPrefix: string;
}

export interface ResolveProjectMediaInput {
  projectId: string;
  slug: string;
  projectName: string;
  fallbackCover?: {
    src: string;
    alt: string;
    caption?: string;
  } | null;
  publicRoot?: string;
}

export interface ResolvedProjectMedia {
  coverImage: ProjectMediaAsset | null;
  galleryImages: readonly ProjectMediaAsset[];
  videos: readonly ProjectMediaAsset[];
}

export function getProjectAssetDirectoryMapping(slug: string): ProjectAssetDirectoryMapping {
  return {
    sourceAssetsDir: `Assets/projects/other-projects/${slug}`,
    publicAssetsDir: `apps/web/public/assets/projects/other-projects/${slug}`,
    publicWebPrefix: `/assets/projects/other-projects/${slug}`,
  };
}

function isCoverFilename(filename: string): boolean {
  const base = path.parse(filename).name.toLowerCase();
  return base === 'cover' || base === 'hero' || base === 'main';
}

/**
 * Inspects per-project asset folders under `public/assets/projects/other-projects/<slug>/`
 * so newly supplied photos or videos activate automatically without 404 requests or code edits.
 */
export function resolveProjectMediaAssets({
  projectId,
  slug,
  projectName,
  fallbackCover = null,
  publicRoot = path.join(process.cwd(), 'public'),
}: ResolveProjectMediaInput): ResolvedProjectMedia {
  const mapping = getProjectAssetDirectoryMapping(slug);
  const projectDiskDir = path.join(
    /*turbopackIgnore: true*/ publicRoot,
    'assets',
    'projects',
    'other-projects',
    slug,
  );

  const discoveredImages: string[] = [];
  const discoveredVideos: string[] = [];

  if (existsSync(/*turbopackIgnore: true*/ projectDiskDir)) {
    const entries = readdirSync(/*turbopackIgnore: true*/ projectDiskDir, { withFileTypes: true })
      .filter((entry) => entry.isFile() && !entry.name.startsWith('.'))
      .map((entry) => entry.name)
      .sort((a, b) => {
        const aCover = isCoverFilename(a) ? 0 : 1;
        const bCover = isCoverFilename(b) ? 0 : 1;
        if (aCover !== bCover) return aCover - bCover;
        return a.localeCompare(b);
      });

    for (const filename of entries) {
      const ext = path.extname(filename).toLowerCase();
      const webPath = `${mapping.publicWebPrefix}/${filename}`;
      if (IMAGE_EXTENSIONS.has(ext)) {
        discoveredImages.push(webPath);
      } else if (VIDEO_EXTENSIONS.has(ext)) {
        discoveredVideos.push(webPath);
      }
    }
  }

  const galleryImages: ProjectMediaAsset[] = [];

  if (discoveredImages.length > 0) {
    discoveredImages.forEach((src, index) => {
      galleryImages.push({
        id: `${projectId}-img-${index + 1}`,
        projectId,
        kind: 'image',
        src,
        alt: `${projectName} architectural view ${index + 1}`,
        aspectRatio: index === 0 ? '16:10' : '4:3',
        isPrimary: index === 0,
        sortOrder: index + 1,
      });
    });
  } else if (fallbackCover) {
    const sanitizedFallback = fallbackCover.src.replace(/^\/+/, '');
    if (
      existsSync(
        /*turbopackIgnore: true*/ path.join(/*turbopackIgnore: true*/ publicRoot, sanitizedFallback),
      )
    ) {
      galleryImages.push({
        id: `${projectId}-cover-1`,
        projectId,
        kind: 'image',
        src: fallbackCover.src,
        alt: fallbackCover.alt,
        caption: fallbackCover.caption,
        aspectRatio: '16:10',
        isPrimary: true,
        sortOrder: 1,
      });
    }
  }

  const videos: ProjectMediaAsset[] = discoveredVideos.map((src, index) => ({
    id: `${projectId}-vid-${index + 1}`,
    projectId,
    kind: 'video',
    src,
    alt: `${projectName} project walkthrough video ${index + 1}`,
    aspectRatio: '16:9',
    sortOrder: index + 1,
  }));

  return {
    coverImage: galleryImages[0] ?? null,
    galleryImages,
    videos,
  };
}
