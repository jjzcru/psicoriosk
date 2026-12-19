# 13. Content decisions

## Status

Accepted — 2026-12-19

## Context

The content comes from the PDF "Página Web". Several choices were confirmed while
turning it into the page.

## Decision

- **Identity:**
  - "psicoriosk" is only the social handle, not the brand. The header shows
    **Katherina Ríos** / "Psicóloga". "Acerca de mí" shows
    **Lcda. Katherina Ríos** · Psicóloga · Idoneidad 8468.
  - She is still completing the master's degree, so the title is "Lcda." (not "Mgtr.").
    The bio says "actualmente curso la maestría", and "Psicóloga Clínica" is not used as
    a title.
- **Copy:**
  - Typos were fixed: "realizó" → "realizo", and "¿Lo qué…?" → "¿Lo que…?".
  - The text uses "tú" and the first person singular throughout (tone: "cercano, cálido
    y claro").
  - The ACT sentence was unfinished in the PDF. A one-line explanation of ACT was
    added; it is **pending review by Katherina** (marked `TODO(content)`).
- **Price:** $65.00 appears only in the FAQ, as in the PDF, not on the service cards.
- **Location:** "Atención presencial y virtual en Panamá", with no street address until
  she wants to publish one.
- **Crisis notice:** a discreet note in the footer points to the Línea 169 (mental
  health) and emergency rooms. The number and wording are **pending her validation**
  before going live (marked `TODO(content)`).
- **Single page.** Section order: header, hero, about, services (6), FAQ (9), contact,
  footer.

## Consequences

- `grep -rn "TODO(content)" src` lists what must be confirmed before launch.
