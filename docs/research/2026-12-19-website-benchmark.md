# Website benchmark: psychologists in Panama

- **Date:** 2026-12-19
- **Goal:** compare psicoriosk.com with other psychologists' websites in Panama and find
  sections or features that are worth adding.
- **Method:** web search, then reading 9 practice websites on their own domains (not
  directories). Pages were read as extracted text. Content inside accordions or loaded
  by JavaScript may be missing, so "not found" means "not seen in the extracted text".

## Sample

| #   | Site                                                                     | Who                      | Notes                                                                                                                                                              |
| --- | ------------------------------------------------------------------------ | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | [psicologopanama.pro](https://www.psicologopanama.pro)                   | Iliana Machado           | Design reference for this project. One page, WhatsApp booking, license "C.I.P 1168", address.                                                                      |
| 2   | [mgsolis.com](https://www.mgsolis.com/)                                  | María Gabriela Solís     | Conditions, 4-step "cómo trabajo", FAQ. WhatsApp only.                                                                                                             |
| 3   | [psicocosmo.com](https://www.psicocosmo.com/)                            | Michelle García Coffre   | Online only. Own booking page, terms (informed consent, cancellation, limits of confidentiality), privacy page, crisis notice. The most complete on legal content. |
| 4   | [psyanacbarahona.com](https://psyanacbarahona.com/)                      | Ana C. Barahona          | Published price ($45), paid ebook, workshop catalog, contact form.                                                                                                 |
| 5   | [psicoterapiapanama.com](https://psicoterapiapanama.com/)                | Unnamed (EFT)            | Price page ($65/$75/$95), payment methods, blog, courses. Footer has spam links, so the site looks compromised.                                                    |
| 6   | [rodsella.wixsite.com/psicologa](https://rodsella.wixsite.com/psicologa) | Rodsella Aragundi        | Only site with insurance (Aetna, Tricare) and sessions in English. Wix subdomain.                                                                                  |
| 7   | [psicologoenpanama.com](https://psicologoenpanama.com/)                  | Carlos Ayala (team of 4) | Prices in the top bar, hours, Yappy and transfer, articles, YouTube.                                                                                               |
| 8   | [psicologaitzaromero.com](https://www.psicologaitzaromero.com/)          | Itza Romero              | Pages per condition, blog, privacy, cookies and legal notice. Its booking button is broken (links to `#`).                                                         |
| 9   | [psicologiayogapanama.com](https://www.psicologiayogapanama.com/)        | Sonia Short              | Testimonials page, EMDR, blog, privacy policy (cites GDPR), Instagram feed.                                                                                        |

## Feature frequency in the sample

| Feature                                                 | Sites (of 9)                  | psicoriosk.com          |
| ------------------------------------------------------- | ----------------------------- | ----------------------- |
| Hero, about, services                                   | 9                             | ✅                      |
| List of conditions treated ("¿En qué te puedo ayudar?") | 7                             | ❌                      |
| Therapeutic approach explained                          | 7                             | ✅ (ACT)                |
| WhatsApp as booking channel                             | 6                             | ✅ (secondary)          |
| FAQ                                                     | 5                             | ✅ (9 questions)        |
| Process / steps ("cómo trabajo")                        | 5                             | ⚠️ Only in a FAQ answer |
| Blog / articles                                         | 5                             | ❌                      |
| Published prices                                        | 3                             | ✅ (FAQ)                |
| Privacy policy                                          | 3 (none cites Ley 81 de 2019) | ❌                      |
| Street address                                          | 3 (no map on any)             | ❌ (decided)            |
| How online sessions work                                | 3 (partial)                   | ❌                      |
| Payment methods (Yappy / ACH)                           | 2                             | ✅ (FAQ)                |
| Hours                                                   | 2                             | ❌                      |
| Contact form                                            | 2                             | ❌ (decided, ADR 0007)  |
| License number                                          | 2 (+1 without a number)       | ✅ (Idoneidad 8468)     |
| Corporate / organizational services                     | 2                             | ✅                      |
| Own online booking page                                 | 1                             | ✅ (Google Calendar)    |
| Cancellation policy                                     | 1                             | ✅ (FAQ)                |
| Limits of confidentiality                               | 1                             | ✅ (FAQ)                |
| Crisis / emergency notice                               | 1                             | ✅ (Línea 169)          |
| Testimonials                                            | 1                             | ❌                      |
| Legal notice + cookie policy                            | 1                             | ❌ (no cookies used)    |
| Insurance                                               | 1                             | ❌                      |
| Sessions in English                                     | 1                             | ❌                      |
| Free or paid download (ebook, guide)                    | 1                             | ❌                      |
| Names the Consejo Técnico de Psicología                 | 0                             | ❌                      |
| Newsletter, podcast/media, gift cards, university logos | 0                             | ❌                      |

## What psicoriosk.com already has

- One page with header, hero, about, services (6), FAQ (9), contact and footer.
- Online self-booking (Google Calendar) as the main call to action, plus WhatsApp. Only
  1 of 9 sites has its own booking page; most rely on WhatsApp only.
- Price ($65), payment methods (transfer, Yappy), 24-hour cancellation policy and the
  limits of confidentiality, all in the FAQ. Few sites publish all of these.
- License number (Idoneidad 8468). Only 2 of 9 sites show one.
- A crisis notice (Línea 169). Only 1 of 9 sites has one.
- Approach explained (ACT), corporate services, and evaluation for children,
  adolescents and adults.
- Things the sample mostly lacks:
  - server-side rendering for SEO and link previews
  - Open Graph image and JSON-LD structured data
  - dark mode, HTTPS-only, and security headers with a CSP
  - cookieless analytics

## What is missing

| Item                                                         | Why it matters                                                                                                                                                            | Depends on Katherina                                  |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| **"¿En qué te puedo ayudar?"** (list of conditions)          | The first thing a visitor looks for, and the strongest SEO lever ("psicóloga ansiedad Panamá"). 7 of 9 sites have it. Today the topics are only mentioned inside the bio. | Yes: which conditions she treats.                     |
| **Privacy notice (Ley 81 de 2019)**                          | She handles health data. Bookings through Google Calendar and WhatsApp collect patient data even though the site has no form. None of the 9 sites cites Ley 81.           | Yes: approve the text.                                |
| **Consejo Técnico de Psicología** next to the license number | Lets visitors verify her license. None of the 9 sites names the council.                                                                                                  | Yes: confirm the exact wording.                       |
| **911** in the crisis notice                                 | The emergency number everyone knows, alongside the Línea 169.                                                                                                             | Yes: already pending validation of the crisis notice. |
| **"Cómo trabajo"** (steps)                                   | Lowers the anxiety of first-time patients. 5 of 9 sites have it.                                                                                                          | Partly: the steps are in the FAQ.                     |
| **How online sessions work**                                 | The site says "virtual" but does not say how (platform, requirements, privacy).                                                                                           | Yes: which platform she uses.                         |
| **Hours**                                                    | Sets expectations about when to write or book.                                                                                                                            | Yes.                                                  |
| **Informed consent / terms page**                            | Formalizes cancellation, confidentiality and online-therapy rules in one place. Only 1 of 9 sites has it.                                                                 | Yes, and ideally reviewed by a lawyer.                |
| **Sessions in English**                                      | Only 1 of 9 sites offers them. A differentiator for expats in Panama City.                                                                                                | Yes: only if she offers them.                         |

## What is not recommended (for now)

| Item                              | Reason                                                                                                                                          |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| **Testimonials**                  | Psychology ethics codes usually restrict asking patients for testimonials. The Panamanian code was not checked. Consult her and the code first. |
| **Blog**                          | Good for SEO only if she writes regularly. An abandoned blog looks worse than none. Revisit in the long term.                                   |
| **Map and street address**        | Already decided: only "Atención presencial y virtual en Panamá" until she wants to publish an address (ADR 0013).                               |
| **Contact form**                  | Already decided: no backend and no stored personal data (ADR 0007).                                                                             |
| **Insurance**                     | Only relevant if she accepts insurance.                                                                                                         |
| **Cookie policy / cookie banner** | The site sets no cookies, and Cloudflare Web Analytics is cookieless. The privacy notice can say so.                                            |
| **Embedded Instagram feed**       | Adds third-party scripts and tracking, and conflicts with the CSP. A link to the profile is enough.                                             |
| **Own booking system**            | Google Calendar covers self-booking without maintenance. See the booking discussion (Punctual compared with Google).                            |

## Recommendations

### Short term: days, no new pages

1. Name the **Consejo Técnico de Psicología** next to "Idoneidad 8468", in "Acerca de
   mí" and in the footer.
2. Add **911** to the crisis notice. Validate the whole notice with her (it is already
   marked `TODO(content)`).
3. Add a **"¿En qué te puedo ayudar?"** section after "Acerca de mí", as a list of
   conditions (ansiedad, depresión, desregulación emocional, duelo, momentos de crisis…).
   Draft it from her bio, mark it `TODO(content)` and confirm with her.
4. Add a **"Cómo trabajo"** section with 3–4 steps: agenda tu cita → primera sesión →
   plan de trabajo → seguimiento. Reuse the first-session FAQ answer.
5. Add a FAQ entry: **"¿Cómo funcionan las sesiones virtuales?"** (platform, what you
   need, a private space).

### Medium term: weeks, first extra page

1. **Privacy notice** at `/privacidad`, citing Ley 81 de 2019. Cover:
   - what data is collected (booking, WhatsApp, email)
   - why, and who processes it (Google, Cloudflare)
   - that no cookies are used
   - how to exercise the rights of access, correction and deletion

   This is the site's first extra page, which is the trigger in ADR 0009 to decide
   routing. The simplest option is a Hono-rendered route without TanStack Router; record
   the choice in a new ADR.

2. **Hours** in Contacto (and in the JSON-LD `openingHours`).
3. **Terms / informed consent** page (`/terminos`): cancellation, confidentiality and
   its limits, online therapy, and minors (evaluations). Ideally reviewed by a lawyer.
4. **Sessions in English**, only if she offers them: a short English section or page.

### Long term: months

1. **Articles / blog**, only with a commitment to publish regularly (for example
   monthly). Topics could match the conditions list for SEO.
2. A **free resource**, such as a guide or worksheet related to ACT, as a lead magnet.
3. A **search presence** beyond the site: a Google Business Profile, and directory
   profiles that link back to the site (Psychology Today, Psicología y Mente).
4. Revisit **testimonials** after checking the ethics code.
5. Revisit an **own booking system** if Google Calendar stops meeting her needs.

## Panama-specific notes

- **License:** practising psychology requires a _certificado de idoneidad_ issued by the
  Consejo Técnico de Psicología (Ley 55 de 2002, per the research; not verified against
  the law text). No site in the sample names the council.
- **Data protection:** Ley 81 de 2019 regulates personal data in Panama. None of the 3
  privacy policies in the sample cites it: one cites the EU's GDPR and another looks
  like an adapted template from Spain.
- **Local touches seen in the sample:** Yappy as a payment method, 911 as the emergency
  number, WhatsApp numbers with +507.

## Sources

Practice websites read:

- https://www.psicologopanama.pro
- https://www.mgsolis.com/ and https://www.mgsolis.com/sesion-de-acompanamiento/
- https://www.psicocosmo.com/, https://www.psicocosmo.com/terminos and
  https://www.psicocosmo.com/privacidad
- https://psyanacbarahona.com/
- https://psicoterapiapanama.com/ and https://psicoterapiapanama.com/precios/
- https://rodsella.wixsite.com/psicologa
- https://psicologoenpanama.com/
- https://www.psicologaitzaromero.com/ and
  https://www.psicologaitzaromero.com/politica-de-privacidad/
- https://www.psicologiayogapanama.com/ and
  https://www.psicologiayogapanama.com/politica-de-privacidad
- https://www.arturosuman.com/ (only its title loaded; not used)

Directories used for discovery:

- https://psicologiaymente.com/directorio/pa/rankings/mejores-psicologos-ciudad-de-panama
- https://psicologiaymente.com/directorio/pa/rankings/mejores-psicologos-ansiedad-ciudad-de-panama
- https://www.psychologytoday.com/pa/psicologos/pn/panama
- https://psiquiatria.com/directorio/itza-itzel-romero
