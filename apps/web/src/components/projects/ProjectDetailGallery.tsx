'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Expand, ImageIcon, X } from 'lucide-react';
import { wrapGalleryIndex } from '@/lib/dankuni-navigation';
import type { ProjectMediaAsset } from '@/lib/projects/project-types';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Heading, Text } from '@/components/ui/Typography';

export interface ProjectDetailGalleryProps {
  projectName: string;
  slug: string;
  images: readonly ProjectMediaAsset[];
}

export function ProjectDetailGallery({
  projectName,
  slug,
  images,
}: ProjectDetailGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const handleClose = useCallback(() => setActiveIndex(null), []);
  const handlePrevious = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : wrapGalleryIndex(prev, -1, images.length),
    );
  }, [images.length]);
  const handleNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : wrapGalleryIndex(prev, 1, images.length),
    );
  }, [images.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrevious();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, handleClose, handleNext, handlePrevious]);

  const activeItem = activeIndex !== null ? images[activeIndex] ?? null : null;

  return (
    <Section
      id="project-gallery"
      spacing="default"
      surface="surface"
      className="border-b border-[var(--border-subtle)]"
    >
      <Container>
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-[length:var(--text-label)] font-medium text-[var(--brand-green-text)]">
                01. Project Gallery
              </p>
              <Heading level="h2">Visuals &amp; Site Perspectives</Heading>
            </div>
            <p className="text-[length:var(--text-caption)] font-medium text-[var(--text-muted)] tabular-nums">
              {images.length > 0
                ? `${images.length} ${images.length === 1 ? 'Frame' : 'Frames'} Available`
                : 'Awaiting Official Site Media'}
            </p>
          </div>

          {images.length > 0 ? (
            <div
              className={
                images.length === 1
                  ? 'grid grid-cols-1 gap-6'
                  : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
              }
            >
              {images.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Open gallery image: ${item.alt}`}
                  className="projects-reveal-item group relative overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-left transition-[border-color,box-shadow] duration-200 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-card)] cursor-pointer"
                >
                  <div
                    className={`relative w-full overflow-hidden bg-[var(--bg-surface-subtle)] ${
                      images.length === 1 ? 'aspect-[16/9] max-h-[520px]' : 'aspect-[4/3]'
                    }`}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes={images.length === 1 ? '100vw' : '(max-width: 1024px) 50vw, 33vw'}
                      referrerPolicy="no-referrer"
                      className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#08101C]/80 via-transparent to-transparent" />
                    <span className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] border border-white/25 bg-[#08101C]/65 text-white backdrop-blur-sm transition-colors group-hover:bg-[#08101C]/85">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <p className="text-[length:var(--text-caption)] font-medium text-[#A8DF6E]">
                        {projectName}
                      </p>
                      <p className="mt-1 text-[length:var(--text-body-sm)] font-medium text-white">
                        {item.caption || item.alt}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 sm:p-8">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--brand-navy-subtle)] text-[var(--brand-navy-text)]">
                <ImageIcon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <Heading level="h4">Project Photography Pending Official Upload</Heading>
                <Text variant="small" tone="secondary">
                  Verified site photographs for <strong>{projectName}</strong> have not been
                  supplied yet. Media placed in{' '}
                  <code className="font-mono text-[length:var(--text-caption)] text-[var(--text-primary)]">
                    public/assets/projects/other-projects/{slug}/
                  </code>{' '}
                  or published through the upcoming Admin portal will display here automatically.
                </Text>
              </div>
            </div>
          )}
        </div>
      </Container>

      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${projectName} gallery viewer`}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#060C16]/95 p-4 sm:p-6 text-white backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
        >
          <div className="flex items-center justify-between gap-4">
            <p className="text-[length:var(--text-body-sm)] font-medium text-white/90 tabular-nums">
              {projectName} · {activeIndex + 1} / {images.length}
            </p>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close gallery viewer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-white/25 bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div
            className="relative mx-auto my-4 flex w-full max-w-5xl flex-1 items-center justify-center"
            onTouchStart={(e) => {
              touchStartXRef.current = e.changedTouches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              const startX = touchStartXRef.current;
              const endX = e.changedTouches[0]?.clientX ?? null;
              touchStartXRef.current = null;
              if (startX === null || endX === null) return;
              if (endX - startX > 45) handlePrevious();
              if (startX - endX > 45) handleNext();
            }}
          >
            <div className="relative h-full max-h-[68dvh] w-full aspect-[16/10] overflow-hidden rounded-[var(--radius-lg)] border border-white/15 bg-[#0B1626]">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                sizes="100vw"
                referrerPolicy="no-referrer"
                className="object-contain"
              />
            </div>
          </div>

          <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4">
            <p className="text-[length:var(--text-body-sm)] text-white/80">
              {activeItem.caption || activeItem.alt}
            </p>
            {images.length > 1 && (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrevious}
                  aria-label="Previous image"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-white/25 bg-white/10 text-white hover:bg-white/20 cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next image"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-white/25 bg-white/10 text-white hover:bg-white/20 cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </Section>
  );
}
