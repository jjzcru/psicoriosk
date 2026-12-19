# 10. Git-flow, Conventional Commits, CI now and deploy later

## Status

Accepted — 2026-12-19. The deployment part is superseded by
[ADR 0014](0014-deploy-with-workers-builds.md).

## Decision

- **Git-flow** branches:
  - `main`: production
  - `develop`: integration
  - `feature/*`: branched from `develop` and merged back into it
  - `release/*` and `hotfix/*`: as in git-flow
- **Conventional Commits** for every commit message (`feat:`, `fix:`, `docs:`,
  `chore:`, `ci:`, `test:`, `refactor:`, `style:`, `build:`).
- **CI** (`.github/workflows/ci.yml`) runs on pull requests into `develop` and `main`,
  and on pushes to them. It runs lint, type-check, tests and build.
- **Deployment is a later step.** It will be a GitHub Actions workflow that deploys to
  Cloudflare: `main` to production, `develop` to a preview. The Worker does not exist in
  the Cloudflare account yet. When it is created:
  1. Create the Worker `psicoriosk` in the account that owns the `psicoriosk.com` zone.
  2. Add the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repository secrets.
  3. Uncomment `domains` in `cloudflare.config.ts`.
  4. Add the deploy workflow (`cf deploy`) and a new ADR.

## Consequences

- No accidental deploys: there is no deploy script or workflow until then.
