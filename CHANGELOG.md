# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[Semantic Versioning](https://semver.org/).

## [0.2.0] - 2026-12-19

### Added

- The Worker is served on the custom domains `psicoriosk.com` and `www.psicoriosk.com`.
  `www` redirects to the apex.

### Changed

- Deployment now uses Cloudflare Workers Builds: `main` goes to production and other
  branches go to previews (ADR 0014).

## [0.1.0] - 2026-12-19

### Added

- Single-page site in Spanish for Lcda. Katherina Ríos. It has seven sections: header,
  hero, about, services, FAQ, contact and footer.
- React 19 is server-rendered by Hono on a Cloudflare Worker and hydrated on the client.
- "Agenda tu cita" buttons link to the online booking page. WhatsApp is a secondary
  channel, with a floating button.
- Booking, WhatsApp, Instagram, email and site URL are runtime variables in
  `cloudflare.config.ts`, validated on every request.
- Brand palette (#1848a0, #a1d1ff, white), self-hosted Playfair Display and Montserrat,
  and light, dark and system themes with no flash on load.
- SEO: meta and Open Graph tags, JSON-LD, `robots.txt` and `sitemap.xml`. `www` redirects
  to the apex domain, and unknown paths return a real 404.
- Security headers, plus a nonce-based Content Security Policy in production.
- Optimized portrait images (AVIF, WebP and JPEG) and an Open Graph image.
- Tests for the config, the Worker routes and page rendering, plus a CI workflow (lint,
  type-check, test, build).
- README, CLAUDE.md and architecture decision records in `docs/adr/`.

[0.2.0]: https://github.com/jjzcru/psicoriosk/releases/tag/v0.2.0
[0.1.0]: https://github.com/jjzcru/psicoriosk/releases/tag/v0.1.0
