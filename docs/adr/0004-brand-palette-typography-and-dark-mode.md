# 4. Brand palette, typography and dark mode

## Status

Accepted — 2026-12-19

## Context

Two visual references were given: the Instagram profile `@psico.riosk` and a branding
sheet in the content PDF (page 3). The branding sheet defines:

- Palette: `#a1d1ff` (light sky blue), `#1848a0` (dark blue) and white.
- Type: Playfair Display for headings and Montserrat ("Clara", light) for body text.
- Tone: close, warm and clear.

## Decision

- **The PDF branding sheet is the source of truth.** The Instagram profile only informs
  mood and derived tints. All other colours are tints or shades of the two brand blues,
  defined as shadcn tokens in `src/styles.css`:
  - Light mode: `--primary` is `#1848a0`, `--accent` is `#a1d1ff`, `--background` is
    white.
  - Dark mode: a deep navy background, near-white text, and `#a1d1ff` as `--primary`.
  - `brand-blue`, `brand-sky` and `surface-soft` are exposed as Tailwind colours.
- **Fonts are self-hosted** with `@fontsource-variable/playfair-display` and
  `@fontsource-variable/montserrat`, not Google Fonts. This avoids sending visitor data
  to a third party, saves a connection and keeps the CSP at `font-src 'self'`. Body copy
  uses Montserrat 300 for long paragraphs and 400 elsewhere.
- **Dark mode** uses the `.dark` class (`@custom-variant dark`), as in `tools`:
  - The selector offers Claro, Oscuro and Sistema. The default is Sistema, which follows
    `prefers-color-scheme`.
  - An explicit choice is stored in `localStorage["theme"]`.
  - An inline script in `<head>` (`THEME_INIT_SCRIPT`, with a CSP nonce) applies the
    class before first paint, so the server-rendered HTML never flashes.
  - The toggle's icon is switched with CSS (`dark:`), so it is correct before hydration.
    The stored preference is read with `useSyncExternalStore` (the server snapshot is
    `"system"`).
- **No logo** for now. The header shows the name "Katherina Ríos" as text. The favicon
  is a plain "K" monogram in the brand colours.

## Consequences

- Changing the palette means editing the CSS variables in `src/styles.css` only.
- When a logo is provided, replace `Brand` in `site-header.tsx` and `public/favicon.svg`.
