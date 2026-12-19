# 9. TanStack libraries only when needed (none yet)

## Status

Accepted — 2026-12-19

## Context

`tools` uses TanStack Router, Query, DB and Table. This project should use TanStack
"like `tools` does, if needed".

## Decision

The site is a single page with in-page anchors, no client-side data fetching and no
tables, so none of the TanStack libraries is needed today. Adding them would only grow
the bundle.

Adopt them when a need appears:

- **TanStack Router:** a second page or route, such as a blog or a legal page. If it
  needs SSR, evaluate TanStack Router SSR or TanStack Start against the Hono setup in
  ADR 0002.
- **TanStack Query:** client-side data fetching.

## Consequences

- The first multi-page change should start with a new ADR that supersedes this one.
