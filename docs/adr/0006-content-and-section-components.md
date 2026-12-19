# 6. Spanish content in data files; one component per section

## Status

Accepted — 2026-12-19

## Context

The page will be edited (copy tweaks, new services, reordering sections) more often than
its layout. The owner asked to be able to reorder sections by moving one component.

## Decision

- All visitor-facing copy lives in `src/content/`:
  - `site.ts`: identity, navigation and SEO
  - `hero.ts`
  - `about.ts`
  - `services.ts`
  - `faq.tsx`
  - `contact.ts`, which also holds the footer copy
- Components only render that data.
- FAQ answers are plain strings, or a function of `SiteConfig` when they need links.
- Each section is a self-contained component in `src/components/sections/`.
  `src/App.tsx` lists them in order, so moving a line reorders the page. Sections link
  to each other only through their anchor `id`s:
  - `#inicio`
  - `#sobre-mi`
  - `#servicios`
  - `#preguntas`
  - `#contacto`
- Code, comments and docs are in English. Only the content is in Spanish (`lang="es-PA"`).

## Consequences

- Adding a service or a question is a data-only change, and tests pick it up
  automatically because they iterate over the content arrays.
