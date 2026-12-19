# 11. SEO, analytics and security headers

## Status

Accepted — 2026-12-19

## Decision

- **Canonical host:** `SITE_URL` (`https://psicoriosk.com`, apex). `www` gets a 301 to the
  apex from the Worker, keeping path and query.
- **Head tags:**
  - `<title>`, meta description, canonical, `lang="es-PA"`, `og:locale es_PA`
  - Open Graph and Twitter card, using a 1200×630 image (`/images/og-image.jpg`)
- **Structured data:** JSON-LD with a `Person` and a `ProfessionalService`. schema.org
  has no "Psychologist" type.
- `robots.txt` and `sitemap.xml` are generated from `SITE_URL`.
- Unknown paths return a real **404** (`noindex`) rather than redirecting to `/`, which
  would create soft-404s.
- **Analytics:** Cloudflare Web Analytics (cookieless, no consent banner). The beacon is
  rendered only when `CF_WEB_ANALYTICS_TOKEN` is set.
- **Security headers** (Hono `secureHeaders`):
  - `nosniff`, HSTS, `Referrer-Policy: strict-origin-when-cross-origin`, and a
    Permissions-Policy that disables camera, microphone and geolocation.
  - In production only, a CSP with a per-request **nonce** for the inline theme script.
    Dev is excluded because Vite injects inline scripts.
  - The CSP allows `'unsafe-inline'` for styles only, because Base UI sets CSS custom
    properties in style attributes.
- **Caching:** the HTML is `Cache-Control: no-cache`, because it carries a per-request
  nonce.
