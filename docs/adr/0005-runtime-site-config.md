# 5. Every link comes from runtime config, never hard-coded

## Status

Accepted — 2026-12-19

## Context

The booking link (`https://calendar.app.google/BqoRyz6qaeoquVYGA`) had to live in a
variable rather than in the code. The same applies to the WhatsApp number, the Instagram
handle, the email address and the domain.

## Decision

- Values are Worker variables in `cloudflare.config.ts` (`worker.env`):
  - `SITE_URL`
  - `BOOKING_URL`
  - `WHATSAPP_NUMBER`
  - `INSTAGRAM_HANDLE`
  - `CONTACT_EMAIL`
  - `CF_WEB_ANALYTICS_TOKEN`

  They can be overridden per environment in the Cloudflare dashboard without a rebuild.

- `shared/config-schema.ts` (zod, **server-only**) validates the env on every request. An
  invalid value returns a 500 instead of rendering broken links.
- `shared/config.ts` (no zod, safe for the client) holds the `SiteConfig` type and the
  link helpers (`whatsappUrl`, `instagramUrl`, `formatPhone`).
- The validated object reaches React through `<SiteConfigProvider>` / `useSiteConfig()`.
  It is also serialized into `<script id="site-config" type="application/json">` (with
  `<`, `>` and `&` escaped), so the client hydrates with identical props.

## Consequences

- Tests use deliberately different URLs and assert that the production URLs never appear,
  which proves nothing is hard-coded.
- A test also parses the values committed in `cloudflare.config.ts`.
- Keeping zod out of the client saves about 80 kB of JS.
