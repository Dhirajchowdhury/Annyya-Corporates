import type { Metadata } from 'next';
import { discoverLocalMediaAssets } from '@/lib/media';
import { deriveProjectFacets } from '@/lib/projects/project-filters';
import {
  getFeaturedFlagshipBanner,
  listCatalogueProjects,
} from '@/lib/projects/project-data';
import { SiteHeader } from '@/components/navigation/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { FeaturedProjectBanner } from '@/components/projects/FeaturedProjectBanner';
import { ProjectsIntroduction } from '@/components/projects/ProjectsIntroduction';
import { ProjectsCatalogueClient } from '@/components/projects/ProjectsCatalogueClient';
import { ProjectsScrollChoreography } from '@/components/projects/ProjectsScrollChoreography';

export const metadata: Metadata = {
  title: 'Projects Catalogue',
  description:
    'Explore Dankuni Smart City and regional residential & mixed-use developments by Annya Corporate Pvt. Ltd. and Nijashree Awas across Hooghly, West Bengal.',
  openGraph: {
    title: 'Projects Catalogue | Annya Corporate Pvt. Ltd.',
    description:
      'Discover Dankuni Smart City alongside River Links, Rishra Abasan, Upasana, and regional developments across Konnagar, Rishra, Uttarpara, Serampore, and Chinsurah.',
    type: 'website',
  },
};

export default async function ProjectsCataloguePage() {
  const [media, flagshipBanner, projects] = await Promise.all([
    Promise.resolve(discoverLocalMediaAssets()),
    getFeaturedFlagshipBanner(),
    listCatalogueProjects(),
  ]);

  const facets = deriveProjectFacets(projects);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <SiteHeader currentPath="/projects" logoSrc={media.brandLogoSrc} />

      <main className="flex-1">
        <ProjectsScrollChoreography>
          <FeaturedProjectBanner banner={flagshipBanner} />
          <ProjectsIntroduction
            totalProjects={projects.length}
            locationCount={facets.locations.length}
            categoryCount={facets.categories.length}
          />
          <ProjectsCatalogueClient projects={projects} />
        </ProjectsScrollChoreography>
      </main>

      <SiteFooter logoSrc={media.brandLogoSrc} />
    </div>
  );
}
