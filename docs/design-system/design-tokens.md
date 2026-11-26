# Design Tokens – Annya Corporate V1

## 1. Provisional Brand Colours

All brand colours are provisional and defined exclusively as CSS custom properties in `apps/web/src/styles/tokens.css`. Updating a token updates the entire interface globally.

| Token | Light Mode Value | Dark Mode Value | Role |
| :--- | :--- | :--- | :--- |
| `--brand-navy` | `#174783` | `#2A63AD` | Primary corporate brand colour & primary CTA fills |
| `--brand-navy-text` | `#174783` | `#85B7F4` | Accessible navy text/links on canvas & surfaces |
| `--brand-green` | `#75BD29` | `#75BD29` | Secondary brand accent & active indicators |
| `--brand-green-text` | `#3F6E0E` | `#9AE04F` | WCAG AA accessible green text/badges |
| `--bg-canvas` | `#F5F7FA` | `#0B1626` | Main viewport background |
| `--bg-surface` | `#FFFFFF` | `#122236` | Card, header, and input surfaces |
| `--bg-surface-elevated` | `#FFFFFF` | `#182D47` | Elevated popovers, drawers, and dropdowns |
| `--bg-surface-subtle` | `#EDF1F7` | `#1E3858` | Subtle badges, skeletons, and nested chips |
| `--bg-header` | `rgba(255, 255, 255, 0.92)` | `rgba(18, 34, 54, 0.92)` | Sticky translucent navbar background |
| `--text-primary` | `#172B45` | `#F2F5F9` | Headings and high-emphasis text |
| `--text-secondary` | `#3E526A` | `#C5D1E0` | Body prose |
| `--text-muted` | `#5C6F87` | `#96A8BF` | Metadata, helper text, and captions |

## 2. Theme Switching Architecture

- **Initial Default:** Light theme (`:root`) when no preference is stored and OS does not prefer dark.
- **Dark Mode:** Activated by adding `.dark` and `data-theme="dark"` on `<html>` (`:root.dark, .dark`).
- **Tailwind v4 Integration:** `apps/web/src/styles/globals.css` declares `@custom-variant dark (&:where(.dark, .dark *));`.
- **Zero-Flash Loading:** `apps/web/src/lib/theme.ts` generates a compact blocking `<script>` in `<head>` inside `app/layout.tsx` that reads `localStorage` (`annya-corporate-theme`) before first paint.
- **System Preference Handling:** When the user has not explicitly selected `'light'` or `'dark'`, the app follows `prefers-color-scheme: dark` (defaulting to Light otherwise). Once the user toggles or selects `'light'` or `'dark'`, that saved selection is never overridden by OS preference changes.
