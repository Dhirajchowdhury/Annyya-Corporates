export interface SectionPosition {
  id: string;
  top: number;
}

/**
 * Determines which section anchor is active for the current scroll position,
 * accounting for sticky main + project navigation headers.
 */
export function computeActiveSectionId(
  sections: readonly SectionPosition[],
  scrollY: number,
  stickyOffset = 140,
): string | null {
  if (sections.length === 0) return null;

  const threshold = scrollY + stickyOffset;
  let activeId = sections[0]?.id ?? null;

  for (const section of sections) {
    if (section.top <= threshold) {
      activeId = section.id;
    } else {
      break;
    }
  }

  return activeId;
}

/**
 * Wraps gallery lightbox slide indices smoothly across boundaries.
 */
export function wrapGalleryIndex(currentIndex: number, delta: number, total: number): number {
  if (total <= 0) return 0;
  return ((currentIndex + delta) % total + total) % total;
}
