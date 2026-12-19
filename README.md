# psicoriosk

Website for **Lcda. Katherina Ríos**, psychologist in Panama (`psicoriosk.com`).

It is a single page in Spanish, server-rendered with React 19 by a Hono app on a
Cloudflare Worker and hydrated on the client.

## Stack

| Concern    | Choice                                                                                     |
| ---------- | ------------------------------------------------------------------------------------------ |
| Server     | [Hono](https://hono.dev) 5 on Cloudflare Workers + Static Assets                           |
| UI         | React 19 (SSR + hydration), shadcn/ui (`base-nova`, Base UI), lucide-react                 |
| Styles     | Tailwind CSS v4 (`@theme` tokens in `src/styles.css`)                                      |
| Toolchain  | [vite-plus](https://github.com/voidzero-dev/vite-plus) (`vp`): Vite, Vitest, Oxlint, Oxfmt |
| Cloudflare | `@cloudflare/vite-plugin` + `cloudflare.config.ts` (`cf`)                                  |
| Language   | TypeScript 7, Node 26.15, npm                                                              |

The reasons behind every choice are in [`docs/adr/`](docs/adr).

## Getting started

```sh
nvm use            # Node 26.15 (or Volta picks it up)
npm install
npm run dev        # http://localhost:5173, runs the Worker in workerd
```

| Script                      | What it does                                                        |
| --------------------------- | ------------------------------------------------------------------- |
| `npm run dev`               | Dev server with HMR and SSR hot reload                              |
| `npm run build`             | `tsc -b` + production build (client assets + Worker bundle)         |
| `npm run preview`           | Serves the production build locally in workerd (CSP enabled)        |
| `npm run lint` / `lint:fix` | Oxlint, which must pass with zero warnings                          |
| `npm run format`            | Oxfmt                                                               |
| `npm run type-check`        | `tsc -b`                                                            |
| `npm test` / `test:watch`   | Vitest (`worker` and `unit` projects)                               |
| `npm run images -- <photo>` | Regenerates `public/images/` from an original photo (ImageMagick 7) |

## Project layout

```text
cloudflare.config.ts     Worker config + site variables (booking URL, WhatsApp…)
worker/
  index.ts               Worker entry point
  app.tsx                Hono app: config, redirects, security headers, routes
  document.tsx           <html> document (head, SEO, theme script, assets)
  seo.ts                 JSON-LD, robots.txt, sitemap.xml
shared/
  config.ts              SiteConfig type + link helpers (client-safe)
  config-schema.ts       zod validation of the Worker env (server-only)
src/
  App.tsx                The page: the list of sections, in order
  root.tsx               React root shared by SSR and hydration
  entry-client.tsx       Hydration entry
  content/               All Spanish copy (edit text here)
  components/sections/   One component per page section
  components/ui/         shadcn/ui components
  lib/                   theme (dark mode), utils
public/                  favicon, optimized images
docs/adr/                Architecture Decision Records
```

### Editing content

- **Text:** edit `src/content/*.ts(x)`. Components only render that data.
- **Section order:** reorder the components in `src/App.tsx`.
- **Links:** booking, WhatsApp, Instagram, email and domain are variables in
  `cloudflare.config.ts` (`worker.env`). They are never written in the code.
- **Before launch:** `grep -rn "TODO(content)" src` lists the copy that is pending
  review.

## Configuration

| Variable                 | Example                      | Used for                                        |
| ------------------------ | ---------------------------- | ----------------------------------------------- |
| `SITE_URL`               | `https://psicoriosk.com`     | Canonical URL, OG tags, sitemap, `www` redirect |
| `BOOKING_URL`            | Google Calendar booking page | Every "Agenda tu cita" button                   |
| `WHATSAPP_NUMBER`        | `50768301504`                | `wa.me` links, displayed phone number           |
| `INSTAGRAM_HANDLE`       | `psico.riosk`                | Instagram link                                  |
| `CONTACT_EMAIL`          | `info@psicoriosk.com`        | `mailto:` link, JSON-LD                         |
| `CF_WEB_ANALYTICS_TOKEN` | _(empty)_                    | Cloudflare Web Analytics beacon (empty = off)   |

Values are validated on every request. An invalid value returns a 500 instead of
rendering broken links.

## Git workflow

- [git-flow](https://nvie.com/posts/a-successful-git-branching-model/): `main`
  (production), `develop` (integration), `feature/*`, `release/*`, `hotfix/*`.
- [Conventional Commits](https://www.conventionalcommits.org/) for every commit.
- CI (lint, type-check, test, build) runs on pull requests into `develop` and `main`.

## Deployment

Cloudflare **Workers Builds** deploys the `psicoriosk` Worker from this repository
([ADR 0014](docs/adr/0014-deploy-with-workers-builds.md)):

- **Production:** pushing to `main` runs `npx cf build` and then
  `npx cf deploy --prebuilt`. The site is served on `psicoriosk.com`, and
  `www.psicoriosk.com` redirects to it.
- **Previews:** pushing to any other branch runs `npx cf previews deploy`.

To release, open a git-flow `release/x.y.z` branch from `develop`, then merge it into
`main` (tagged `vx.y.z`) and back into `develop`.

The build settings live in the Cloudflare dashboard (Worker → Settings → Builds), not in
the repo.

Zone settings:

- **Web Analytics:** enabled with Cloudflare's automatic setup, so the beacon is
  injected at the edge. `CF_WEB_ANALYTICS_TOKEN` stays empty to avoid counting visits
  twice. Set it only if the site is switched to manual JS snippet installation.
- **Email Address Obfuscation** does not apply to HTML generated by a Worker, so
  `info@psicoriosk.com` is published in plain text on purpose
  ([ADR 0007](docs/adr/0007-booking-and-contact-channels.md)).
