# Animation Guidelines – Annya Corporate V1

## 1. Dual-Engine Division of Responsibility

- **GSAP (`apps/web/src/lib/gsap.ts`):** Scroll-driven choreography (`ScrollTrigger`), parallax depth, and hero-to-section transitions.
- **Motion for React (`apps/web/src/lib/motion.ts`):** UI component states, drawers, dropdowns, hover interactions, and standard entrance reveals.

## 2. Easing & Duration Tokens

- **Primary Architectural Curve:** `[0.16, 1, 0.3, 1]` (Motion) / `power3.out` (GSAP) — smooth settling with zero bounce.
- **Routine Micro-Interactions:** `140ms–200ms` (`MOTION_DURATION.fast`).
- **Section & Card Reveals:** `320ms–560ms` (`MOTION_DURATION.standard` / `deliberate`).

## 3. Performance & Accessibility Rules

1. **Compositor-Only Properties:** Animate only `transform` (`x`, `y`, `scale`) and `opacity`. Never animate `width`, `height`, `top`, `left`, or `margin`.
2. **Reduced Motion Compliance:**
   - `MotionProvider` sets `<MotionConfig reducedMotion="user">`.
   - `globals.css` includes `@media (prefers-reduced-motion: reduce)` fallbacks.
   - `GsapScrollShowcase` uses `gsap.matchMedia()` with explicit `(prefers-reduced-motion: no-preference)` guards.
3. **Strict Cleanup:** Always scope GSAP animations with `useGSAP(..., { scope })` and return `() => mm.revert()`.
