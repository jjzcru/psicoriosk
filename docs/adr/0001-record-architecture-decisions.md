# 1. Record architecture decisions

## Status

Accepted — 2026-12-19

## Context

The project was scoped in a structured Q&A session before any code was written. Those
answers (stack, hosting, content, design, workflow) need to survive beyond the
conversation they were made in, so future changes can be checked against the reasons
behind them.

## Decision

Keep Architecture Decision Records in `docs/adr/`, one numbered Markdown file per
decision, using the format: Status, Context, Decision, Consequences. Code and docs are
written in English; site content is in Spanish.

A superseded decision is not edited away: add a new ADR and mark the old one
`Superseded by NNNN`.

## Consequences

- Any change that contradicts an ADR should come with a new ADR.
- `CLAUDE.md` links here so agents read the decisions before changing the code.
