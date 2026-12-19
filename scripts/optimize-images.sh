#!/usr/bin/env bash
# Generates the optimized portrait images committed under public/images/.
# The original photo is NOT committed (it is ~29 MB); keep it outside the repo
# and pass its path as the first argument:
#
#   npm run images -- /path/to/original.jpg
#
# Requires ImageMagick 7 (`magick`) built with AVIF + WebP support.
set -euo pipefail

SRC="${1:?Usage: npm run images -- /path/to/original.jpg}"
OUT="$(cd "$(dirname "$0")/.." && pwd)/public/images"
mkdir -p "$OUT"

# Portrait: 4:5 crop starting slightly below the top of the frame (removes the
# empty background above the head), exported at two widths for srcset.
PORTRAIT_CROP="4672x5840+0+600"
for width in 640 1200; do
  magick "$SRC" -crop "$PORTRAIT_CROP" +repage -resize "${width}x" -strip \
    -quality 80 "$OUT/katherina-rios-${width}.jpg"
  magick "$SRC" -crop "$PORTRAIT_CROP" +repage -resize "${width}x" -strip \
    -quality 78 "$OUT/katherina-rios-${width}.webp"
  magick "$SRC" -crop "$PORTRAIT_CROP" +repage -resize "${width}x" -strip \
    -quality 60 "$OUT/katherina-rios-${width}.avif"
done

# Open Graph / social preview: 1200x630 (1.91:1) centred on the face.
magick "$SRC" -crop "4672x2453+0+700" +repage -resize "1200x630!" -strip \
  -quality 82 "$OUT/og-image.jpg"

ls -lh "$OUT"
