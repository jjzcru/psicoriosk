# 7. Booking: Google Calendar first, WhatsApp second; no contact form

## Status

Accepted — 2026-12-19

## Context

The reference site (psicologopanama.pro) sends every booking call to action to WhatsApp.
The content PDF also says to book via WhatsApp. However, an online booking page
(Google Calendar appointment schedule) was requested as the call to action.

## Decision

- **Primary call to action:** "Agenda tu cita" opens `BOOKING_URL` in a new tab. It
  appears in the header, the hero, the mobile menu and the closing banner of Contacto.
- **Secondary channel:** WhatsApp, as a floating button and in Contacto, with a
  pre-filled message. The FAQ answer "¿Cómo puedo agendar una sesión?" was rewritten to
  mention both channels.
- **Contact channels:** WhatsApp, Instagram and email (`mailto:`). There is **no contact
  form**, so there is no backend and no personal data to store.
- In production, Cloudflare Email Obfuscation (zone setting) protects the email address
  from scrapers.

## Consequences

- No server-side form handling, spam protection or data retention concerns.
