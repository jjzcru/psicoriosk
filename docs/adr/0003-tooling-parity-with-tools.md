# 3. Mirror the `tools` toolchain, minus Storybook and Playwright

## Status

Accepted — 2026-12-19

## Context

The same people maintain this project and `tools` (`~/Workspace/Canvasflow/tools`).
Sharing conventions keeps context switching cheap.

## Decision

Use the same base toolchain as `tools`:

- **npm**, with Node 26.15 pinned through `.nvmrc`, Volta and `engines`.
- **vite-plus** (`vp`) for dev, build, lint (Oxlint, `-c .oxlintrc.json`), format
  (Oxfmt) and tests (Vitest, imported from `vite-plus/test`). `vite` and `vitest` are
  pinned and overridden to the vite-plus core, exactly like `tools`.
- **TypeScript 7** with project references (`tsc -b`): `app` (src + shared), `worker`
  (worker + shared) and `node` (configs). The same strictness flags as `tools`.
- **Tailwind CSS v4** via `@tailwindcss/vite`, with no config file. Tokens are set with
  `@theme inline` in `src/styles.css`.
- Two Vitest projects:
  - `worker`: Node environment, Hono app and shared helpers
  - `unit`: jsdom, React components

Deliberately left out: Storybook, Playwright (visual, a11y, e2e), the PWA service
worker and TanStack (see ADR 0009).

## Consequences

- Lint must pass with zero warnings, as in `tools`.
- Do not run `vp cache clean` (in `tools` it corrupted `package.json`; see `tools` ADR
  0003).
- Upgrade `vite-plus`, the `vite` alias and the `vitest` pin together.
