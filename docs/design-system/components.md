# Component Inventory – Annya Corporate V1

All UI components live in `apps/web/src/components/ui/` and layout primitives live in `apps/web/src/components/layout/`.

## 1. UI Primitives (`components/ui`)

- **Typography (`Typography.tsx`):** `DisplayHeading`, `Heading` (`h1`–`h4`), `Text` (`lead`, `body`, `small`, `caption`, `label`).
- **Buttons (`Button.tsx`):** `primary`, `secondary`, `outline`, `text`, `icon` variants; `sm` (`40px`), `md` (`44px`), `lg` (`48px`) sizes; `loading` spinner and `aria-busy`.
- **Cards (`Card.tsx`):**
  - `ContentCard`: Hairline border, optional single-level elevation, hover lift option.
  - `ProjectCardFoundation`: 16:10 local static asset-ready (`/assets/...`) media slot, architectural fallback, unboxed typographic metadata (`Location · Category · Status`), flagship marker, and route link.
  - `ImageCard`: Aspect-ratio locked (`16/9`, `4/3`, `1/1`) media frame with resilient fallback.
  - `InfoCard`: Icon + heading + body + optional action.
- **Form Controls:** `Input`, `Textarea`, `Select` (native-backed for iOS/Android reliability), `Label` (required marker + `aria-describedby` wiring).
- **Feedback & Indicators:** `Badge`, `Divider`, `LoadingState`, `EmptyState`, `Skeleton`, `ProjectCardSkeleton`.

## 2. Layout & Navigation Foundations (`components/layout`)

- `Container`: Responsive width container (`sm`, `md`, `lg`, `xl`, `full`).
- `Section`: Vertical spacing (`compact`, `default`, `spacious`) and surface switcher (`canvas`, `surface`, `subtle`, `contrast`).
- `Grid`, `Stack`, `Cluster`: Responsive CSS Grid and Flex layout utilities.
- `NavbarFoundation` & `MobileDrawer`: Three-zone desktop bar + `100dvh` accessible mobile drawer.
- `Dropdown`: Keyboard-navigable (`Escape`, outside click, ARIA menu) dropdown foundation.
- `ThemeToggle`: Accessible light/dark switcher.
- `AccountPlaceholder`: Reserved non-CRM customer portal placeholder.
- `FooterFoundation`: Minimal corporate footer shell.
