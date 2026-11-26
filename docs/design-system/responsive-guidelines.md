# Responsive Guidelines – Annya Corporate V1

## 1. Target Devices & Breakpoints

The design system is engineered for Android smartphones, iPhones (iOS Safari), tablets, laptops, and 1440px+ desktop displays:

- `xs`: `360px` (compact Android/iPhone viewports)
- `sm`: `640px` (large phones / small landscape)
- `md`: `768px` (tablets)
- `lg`: `1024px` (laptops / small desktops)
- `xl`: `1280px` (standard desktop)
- `2xl`: `1440px` (widescreen corporate baseline)

## 2. Mobile-First Engineering Rules

1. **Zero Horizontal Overflow:** Root `body` uses `overflow-x: clip`, and grids/media containers never exceed viewport width.
2. **Touch Targets (`>= 44px`):** Interactive buttons, theme toggles, form inputs, native selects, and mobile drawer links enforce `min-h-[44px]` (`min-h-[48px]` inside mobile drawers).
3. **iOS Safari & Android Viewport Safety:** Full-height drawers and layouts use `100dvh` instead of `100vh` to prevent address-bar clipping.
4. **Sticky Header Height Budget:** Sticky navigation height is locked to `64px` (`h-16`), keeping fixed chrome well under 15% of mobile viewport height.
5. **Native Form Controls:** `<select>` uses styled native controls so iOS Safari and Android pickers remain fast and accessible.
