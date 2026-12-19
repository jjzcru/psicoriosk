# 2. Server-render React with Hono on Cloudflare Workers

## Status

Accepted — 2026-12-19

## Context

The sibling project `tools` is a client-rendered React SPA on Cloudflare **Pages**, with
Hono only serving `/api/*` through a hand-written Pages Functions adapter (Hono 5
dropped `hono/cloudflare-pages`). Its `CLAUDE.md` already flags Workers with static
assets as the likely next step.

This site is a marketing landing page for a psychologist. A client-rendered SPA ships an
empty `<div id="root">` to search engines and to the link previews WhatsApp and
Instagram generate, which hurts exactly the channels the site depends on. The options
were:

- **A.** SSR with Hono on a Worker (React `renderToReadableStream`, hydrate on the client).
- **B.** Prerender at build time (static HTML, config fixed at build, Hono barely used).
- **C.** SPA like `tools`.

## Decision

Option A.

- **Hosting:** a single Cloudflare **Worker** with **Workers Static Assets**. Hashed
  assets and `public/` are served by the asset layer. Requests that match no file (`/`,
  `/robots.txt`, `/sitemap.xml`, unknown paths) reach the Worker (`notFoundHandling:
  "none"`).
- **Hono** (`worker/app.tsx`) does the following:
  - validates the runtime config
  - redirects `www` to the apex
  - sends security headers, including a nonce-based CSP in production
  - renders the page
  - serves `robots.txt` and `sitemap.xml`
  - returns a real 404
- **Rendering:** `<Root>` (StrictMode + `<App>`) is rendered with `renderToString` _as its
  own React root_, then injected into `<Document>`, which is streamed. If `<App>` were
  rendered inline inside `<html>`, its `useId()` values would get a different tree
  position from the client's `hydrateRoot(#root)` and cause hydration mismatches in Base
  UI ids.
- **Dev/build:** `@cloudflare/vite-plugin` runs the Worker inside workerd during
  `vp dev` and builds it. `vite-ssr-components` (by Hono's author) provides the
  following:
  - `<ViteClient>`, `<ReactRefresh>`, `<Script>` and `<Link>`, which resolve to source
    paths in dev and to hashed manifest paths in production
  - SSR hot reload
- **Configuration file:** `@cloudflare/vite-plugin` v2 no longer reads `wrangler.toml`.
  Worker configuration lives in `cloudflare.config.ts` (`cf/config`). This file was
  generated with `npx cf migrate`, and `wrangler` is not a dependency.

## Consequences

- Each request renders the page, which costs a few ms of CPU on a Worker. Config changes
  (for example a new booking URL) need no rebuild, only new Worker vars.
- The Cloudflare plugin cannot boot inside Vitest, so `vite.config.ts` disables it (and
  `ssrPlugin`) when `VITEST` is set. Worker tests call `createApp().request()` directly
  in Node.
- `Date` at Worker module scope returns the epoch. Anything time-based (for example the
  footer year) must be computed during a request.
- Deployment (GitHub Actions → Cloudflare) is a later step; see ADR 0010.
