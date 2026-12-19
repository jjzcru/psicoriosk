# 14. Deploy with Cloudflare Workers Builds and serve the custom domain

## Status

Accepted — 2026-12-19. Supersedes the deployment part of ADR 0010.

## Context

ADR 0010 deferred deployment and assumed it would be a GitHub Actions workflow that runs
`cf deploy` with a Cloudflare API token stored in GitHub secrets. When the time came, the
repository (`github.com/jjzcru/psicoriosk`) was connected directly to the Worker with
Cloudflare's Git integration (Workers Builds) instead.

## Decision

- **Workers Builds deploys the Worker `psicoriosk`.** It is configured in the Cloudflare
  dashboard (Settings → Builds), not in the repository:
  - Production branch: `main`.
  - Build command: `npx cf build`.
  - Deploy command: `npx cf deploy --prebuilt`.
  - Non-production branch command: `npx cf previews deploy` (previews for `develop`,
    `feature/*` and the other branches).
  - Root directory: `/`.
- **No deploy workflow and no Cloudflare token in GitHub.** GitHub Actions keeps running
  only the CI checks (lint, type-check, test, build) from ADR 0010.
- **Custom domains** are declared in `cloudflare.config.ts` (`worker.domains`):
  `psicoriosk.com` and `www.psicoriosk.com`. The zone is in the same account, so
  Cloudflare creates the DNS records and certificates on deploy. The Worker redirects
  `www` to the apex (`SITE_URL`), as described in ADR 0011.

## Consequences

- Shipping to production means a git-flow release (or hotfix) merged into `main`.
  Merging into `develop` only updates a preview.
- Build settings live in the dashboard. If they change, update this ADR.
- If a build fails because of the Node version, set the `NODE_VERSION=26.15.0` build
  variable in Workers Builds.
