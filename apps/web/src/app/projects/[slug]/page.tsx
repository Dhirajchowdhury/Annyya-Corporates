import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { discoverLocalMediaAssets } from '@/lib/media';
import {
  getCatalogueProjectBySlug,
  listCatalogueProjectSlugs,
} from '@/lib/projects/project-data';
import { SiteHeader } from '@/components/navigation/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { ProjectDetailHero } from '@/components/projects/ProjectDetailHero';
import { ProjectDetailGallery } from '@/components/projects/ProjectDetailGallery';
import { ProjectEnquiry } from '@/components/projects/ProjectEnquiry';
import { ProjectsScrollChoreography } from '@/components/projects/ProjectsScrollChoreography';

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await listCatalogueProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;

  if (slug === 'dankuni-smart-city') {
    return {
      title: 'Dankuni Smart City',
    };
  }

  const project = await getCatalogueProjectBySlug(slug);
  if (!project) {
    return {
      title: 'Project Not Found',
      description: 'The requested development could not be found in the Annya Corporate portfolio.',
    };
  }

  return {
    title: `${project.name} | ${project.location}`,
    description: project.shortDescription,
    openGraph: {
      title: `${project.name} | Annya Corporate`,
      description: project.shortDescription,
      type: 'website',
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params;

  if (slug === 'dankuni-smart-city') {
    redirect('/projects/dankuni-smart-city');
  }

  const project = await getCatalogueProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const media = discoverLocalMediaAssets();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <SiteHeader currentPath="/projects" logoSrc={media.brandLogoSrc} />

      <main className="flex-1">
        <ProjectsScrollChoreography>
          <ProjectDetailHero project={project} />
          <ProjectDetailGallery
            projectName={project.name}
            slug={project.slug}
            images={project.galleryImages}
          />
          <ProjectEnquiry project={project} />
        </ProjectsScrollChoreography>
      </main>

      <SiteFooter logoSrc={media.brandLogoSrc} />
    </div>
  );
}
