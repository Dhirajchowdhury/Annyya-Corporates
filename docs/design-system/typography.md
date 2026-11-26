# Typography System – Annya Corporate V1

## 1. Font Stack

Fonts are self-hosted via `next/font/google` in `apps/web/src/app/layout.tsx`:

- **Display (`--font-display`):** `Outfit` (weights `500`, `600`, `700`) — geometric architectural proportions for Display and H1–H4 headings.
- **Body (`--font-sans`):** `DM Sans` (weights `400`, `500`, `600`, `700`) — high legibility across mobile and desktop screens.
- **Monospace (`--font-mono`):** `JetBrains Mono` (weights `400`, `500`) — reserved strictly for tabular indices, metrics, and route identifiers.

## 2. Fluid Type Scale (`clamp()`)

Defined in `apps/web/src/styles/tokens.css` and consumed via `DisplayHeading`, `Heading`, and `Text` in `apps/web/src/components/ui/Typography.tsx`:

| Role | Token | Scale |
| :--- | :--- | :--- |
| Display | `--text-display` | `clamp(2.25rem, 4.2vw, 3.75rem)` |
| H1 | `--text-h1` | `clamp(1.875rem, 3.2vw, 2.875rem)` |
| H2 | `--text-h2` | `clamp(1.5rem, 2.4vw, 2.125rem)` |
| H3 | `--text-h3` | `clamp(1.25rem, 1.8vw, 1.5rem)` |
| H4 | `--text-h4` | `clamp(1.0625rem, 1.3vw, 1.25rem)` |
| Body Large | `--text-body-lg` | `clamp(1.0625rem, 1.15vw, 1.1875rem)` |
| Body Regular | `--text-body` | `1rem` |
| Body Small | `--text-body-sm` | `0.875rem` |
| Label | `--text-label` | `0.8125rem` |
| Caption | `--text-caption` | `0.75rem` |

## 3. Readability Standards

- Headlines use `[text-wrap:balance]` to avoid single-word orphan lines.
- Dark mode applies subtle letter-spacing optical compensation (`0.005em`).
- Tabular figures (`tabular-nums`) are available on `Text` via `tabular={true}`.
