# 12. Pre-generated responsive images

## Status

Accepted — 2026-12-19

## Context

The only photo provided is 4672×7008 and about 29 MB.

## Decision

- `scripts/optimize-images.sh` (ImageMagick 7) generates the committed files in
  `public/images/`:
  - A 4:5 portrait crop, at 640 and 1200 px wide, in AVIF, WebP and JPEG.
  - `og-image.jpg`, 1200×630, centred on the face.
- The original photo is **not committed**. Rerun the script with
  `npm run images -- /path/to/original.jpg`.
- `<Portrait>` renders a `<picture>` with AVIF, then WebP, then JPEG, plus
  `srcset`/`sizes` and explicit dimensions (no layout shift).
- The hero image is `fetchpriority="high"` and eager; the others are lazy.

## Consequences

- New photos follow the same script (extend it with new crops as needed).
