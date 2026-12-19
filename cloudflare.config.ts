import { bindings, defineConfig } from "cf/config";

/**
 * Cloudflare Worker for psicoriosk.com (docs/adr/0002).
 *
 * Deployed by Cloudflare Workers Builds from the GitHub repository
 * (docs/adr/0014): `main` → production, other branches → previews.
 */
export default defineConfig({
  worker: {
    name: "psicoriosk",
    compatibilityDate: "2026-12-01",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "./worker/index.ts",
    observability: {
      enabled: true,
    },
    // Static files (public/ + the client bundle) are served by Workers Static
    // Assets; anything that is not a file (e.g. "/") falls through to the Worker.
    assets: {
      notFoundHandling: "none",
    },
    // Custom domains (the psicoriosk.com zone is in the same account). Both
    // hosts reach the Worker, which redirects `www` to the apex (SITE_URL).
    domains: ["psicoriosk.com", "www.psicoriosk.com"],

    // Every value the site links to lives here instead of being hard-coded.
    // The Worker validates them on each request (shared/config.ts).
    env: {
      SITE_URL: bindings.text("https://psicoriosk.com"),
      BOOKING_URL: bindings.text("https://calendar.app.google/BqoRyz6qaeoquVYGA"),
      WHATSAPP_NUMBER: bindings.text("50768301504"),
      INSTAGRAM_HANDLE: bindings.text("psico.riosk"),
      CONTACT_EMAIL: bindings.text("info@psicoriosk.com"),
      // Cloudflare Web Analytics site token. Empty = beacon not rendered.
      CF_WEB_ANALYTICS_TOKEN: bindings.text(""),
    },
  },
});
