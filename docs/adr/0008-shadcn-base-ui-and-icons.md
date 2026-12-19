# 8. shadcn/ui (base-nova on Base UI) and lucide icons

## Status

Accepted — 2026-12-19

## Context

`tools` uses shadcn/ui with the `base-nova` style, built on Base UI.

## Decision

- **Same `components.json` as `tools`**, except the CSS path. Only the components the
  page needs are installed:
  - `button`
  - `card`
  - `accordion` (FAQ)
  - `sheet` (mobile menu)
  - `dropdown-menu` (theme selector)
- **FAQ accordion:** uses `hiddenUntilFound`, so collapsed answers are still in the
  server HTML (indexable, and found by the browser's find-in-page).
- **Icons:** `lucide-react`. Lucide ships no brand logos, so:
  - Instagram is a small inline SVG in lucide's style (`brand-icons.tsx`).
  - WhatsApp uses `MessageCircle` on the WhatsApp green.
- **CLI fix:** the shadcn CLI generated `import { cn } from "cn"` and installed an
  unrelated `cn` npm package. That was replaced with `@/lib/utils` and the package was
  removed. Check this again after running `shadcn add`.

## Consequences

- Base UI and react-dom make up most of the ~140 kB gzip client bundle. That is
  acceptable for now; revisit if Core Web Vitals suffer.
