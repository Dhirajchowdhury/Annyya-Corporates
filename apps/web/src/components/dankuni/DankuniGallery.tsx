'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { DANKUNI_GALLERY_MEDIA } from '@/config/dankuni-smart-city';
import { wrapGalleryIndex } from '@/lib/dankuni-navigation';
import { cn } from '@/lib/cn';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Heading, Text } from '@/components/ui/Typography';

export function DankuniGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const totalItems = DANKUNI_GALLERY_MEDIA.length;
  const activeItem = activeIndex !== null ? DANKUNI_GALLERY_MEDIA[activeIndex] ?? null : null;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? 0 : wrapGalleryIndex(prev, 1, totalItems)));
  }, [totalItems]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? 0 : wrapGalleryIndex(prev, -1, totalItems)));
  }, [totalItems]);

  const closeModal = useCallback(() => {
    setActiveIndex(null);
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeModal();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, closeModal, goNext, goPrev]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = event.changedTouches[0]?.clientX;
    if (typeof endX !== 'number') return;

    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;

    if (Math.abs(deltaX) < 40) return;
    if (deltaX < 0) {
      goNext();
    } else {
      goPrev();
    }
  };

  return (
    <Section
      id="gallery"
      spacing="spacious"
      surface="surface"
      className="scroll-mt-32 border-y border-[var(--border-subtle)]"
    >
      <Container>
        <div className="flex flex-col gap-10">
          {/* Gallery Header */}
          <div className="dankuni-reveal-item flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-3">
              <p className="text-[length:var(--text-label)] font-medium text-[var(--brand-green-text)]">
                04. Project Gallery
              </p>
              <Heading level="h2">
                Architectural Perspectives &amp; Planned Spaces
              </Heading>
              <Text variant="body" tone="secondary">
                Select any frame to open the full-screen viewer with keyboard and swipe
                navigation. Current visuals are temporary architectural placeholders prepared
                ahead of final on-site project photography.
              </Text>
            </div>

            <p className="text-[length:var(--text-caption)] font-medium text-[var(--text-muted)] tabular-nums shrink-0">
              {totalItems} Curated Perspectives
            </p>
          </div>

          {/* Responsive Editorial Grid */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
            {DANKUNI_GALLERY_MEDIA.map((item, index) => {
              const isLead = index === 0;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Open gallery viewer: ${item.title}`}
                  className={cn(
                    'dankuni-reveal-item group relative flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-left transition-[border-color,box-shadow] duration-200 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-card)] cursor-pointer',
                    isLead ? 'md:col-span-2 lg:col-span-7' : 'lg:col-span-5',
                    index === 2 && 'lg:col-span-4',
                    index === 3 && 'lg:col-span-4',
                    index === 4 && 'md:col-span-2 lg:col-span-4',
                  )}
                >
                  <div
                    className={cn(
                      'relative w-full overflow-hidden bg-[var(--bg-surface-subtle)]',
                      isLead ? 'aspect-[16/10] lg:aspect-[16/10]' : 'aspect-[4/3]',
                    )}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      loading="lazy"
                      sizes={
                        isLead
                          ? '(max-width: 1024px) 100vw, 58vw'
                          : '(max-width: 768px) 100vw, 35vw'
                      }
                      referrerPolicy="no-referrer"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />

                    <div className="pointer-events-none absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] border border-white/25 bg-[#08101C]/65 text-white opacity-90 transition-opacity group-hover:opacity-100">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col gap-1.5 p-5">
                    <div className="flex flex-wrap items-center gap-2 text-[length:var(--text-caption)] font-medium text-[var(--text-muted)]">
                      <span className="text-[var(--brand-green-text)]">{item.category}</span>
                      {item.isPlaceholder && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>Illustrative Placeholder</span>
                        </>
                      )}
                    </div>
                    <h3 className="font-display text-[length:var(--text-h4)] font-semibold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="text-[length:var(--text-body-sm)] leading-relaxed text-[var(--text-secondary)]">
                      {item.caption}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </Container>

      {/* Accessible Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery viewer: ${activeItem.title}`}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#060D17]/94 p-4 sm:p-6 text-white backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          {/* Top Bar */}
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[length:var(--text-caption)] text-[#A8DF6E]">
                {activeItem.category} · {activeIndex + 1} / {totalItems}
                {activeItem.isPlaceholder ? ' · Illustrative Architectural Placeholder' : ''}
              </p>
              <p className="truncate font-display text-[length:var(--text-h4)] font-semibold text-white">
                {activeItem.title}
              </p>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeModal}
              aria-label="Close gallery lightbox"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[var(--radius-md)] border border-white/25 bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer shrink-0"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Image Stage with Touch Swipe */}
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative mx-auto my-4 flex w-full max-w-6xl flex-1 items-center justify-center"
          >
            <div className="relative h-[54vh] sm:h-[66vh] w-full overflow-hidden rounded-[var(--radius-xl)] border border-white/15 bg-[#0B1626]">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                sizes="95vw"
                referrerPolicy="no-referrer"
                className="object-contain"
              />
            </div>
          </div>

          {/* Caption & Navigation Controls */}
          <div className="mx-auto flex w-full max-w-6xl flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="max-w-2xl text-[length:var(--text-body-sm)] leading-relaxed text-white/80">
              {activeItem.caption}
            </p>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous gallery image"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-md)] border border-white/25 bg-white/10 px-4 py-2 text-[length:var(--text-body-sm)] font-medium text-white hover:bg-white/20 transition-colors cursor-pointer whitespace-nowrap"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous</span>
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next gallery image"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-md)] bg-[var(--brand-green)] px-4 py-2 text-[length:var(--text-body-sm)] font-semibold text-[#0B1904] hover:bg-[var(--brand-green-hover)] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}
