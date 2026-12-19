# CLAUDE.md

Website for Lcda. Katherina Ríos, a psychologist in Panama. It is a single page,
server-rendered React 19 run by Hono on a Cloudflare Worker. Read `README.md` for the
layout and `docs/adr/` for why things are the way they are. Any change that contradicts
an ADR needs a new ADR.

## Rules

- **Language:** code, comments, docs, ADRs and commit messages are in **English**. All
  visitor-facing content is in **Spanish** (Panama, `es-PA`), uses "tú", and its tone is
  close, warm and clear.
- **No hard-coded links:** booking, WhatsApp, Instagram, email and site URL come from
  `useSiteConfig()` (client) or `c.get("config")` (Worker). Their values live in
  `cloudflare.config.ts` → `worker.env`. When adding a variable, update `SiteConfig` and
  `SiteConfigEnv` (`shared/config.ts`), the zod schema (`shared/config-schema.ts`), the
  README table and the tests.
- **Copy lives in `src/content/`.** Section components only render data. Each section is
  one component in `src/components/sections/`, and `src/App.tsx` is the ordered list.
- **Keep zod out of client code.** `shared/config.ts` is imported by the client;
  validation lives in `shared/config-schema.ts`, which only the Worker uses.
- **Hydration:** the server renders `<Root>` as its own React root (`renderToString`)
  and injects it into `<Document>`. Do not render `<App>` inline inside `<Document>`:
  that breaks `useId()` and Base UI ids no longer match on hydration. Anything that
  differs between server and client (localStorage, `matchMedia`, time) must be read
  after hydration or through `useSyncExternalStore` with a server snapshot.
- **Workers gotcha:** `Date` at module scope returns the epoch. Compute time-based values
  during the request.
- **shadcn:** add components with `npx shadcn@latest add <name>`, then check the imports.
  The CLI once wrote `import { cn } from "cn"` and installed a bogus `cn` package; it
  must be `@/lib/utils`.
- **Commits:** Conventional Commits. Branching is git-flow (`feature/*` from `develop`).
  Deploys are done by Cloudflare Workers Builds when
  `main` changes (ADR 0014); do not add a deploy workflow to GitHub Actions.

## Commands

- `npm run dev`, `npm run build`, `npm run preview` (production build in workerd,
  with CSP).
- `npm run lint`: must report **zero warnings**.
- `npm run type-check` (`tsc -b`, never plain `tsc`), `npm test`, `npm run format`.
- Never run `vp cache clean`: in the sibling `tools` project it corrupted
  `package.json`.
- Upgrade `vite-plus`, the `vite` alias and the `vitest` pin together (`package.json`
  `devDependencies` + `overrides`).
