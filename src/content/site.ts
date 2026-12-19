/**
 * Site-wide copy (Spanish). Identity, navigation and SEO text.
 * Links (booking, WhatsApp, Instagram, email) are NOT here: they come from
 * the runtime config (shared/config.ts).
 */

export const person = {
  name: "Katherina Ríos",
  /** Title used in "Acerca de mí". "Lcda." until the master's degree is completed. */
  fullTitle: "Lcda. Katherina Ríos",
  role: "Psicóloga",
  license: "Idoneidad 8468",
  slogan: "Tu psicóloga de confianza",
  location: "Panamá",
} as const;

export interface NavItem {
  label: string;
  /** In-page anchor, matches a section's `id`. */
  href: `#${string}`;
}

export const navigation: NavItem[] = [
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Servicios", href: "#servicios" },
  { label: "Preguntas", href: "#preguntas" },
  { label: "Contacto", href: "#contacto" },
];

export const bookingCta = {
  label: "Agenda tu cita",
  /** Pre-filled WhatsApp message for the secondary booking channel. */
  whatsappMessage: "Hola, me gustaría agendar una cita.",
} as const;

export const seo = {
  title: "Katherina Ríos | Psicóloga en Panamá",
  description:
    "Lcda. Katherina Ríos, psicóloga en Panamá. Terapia individual para adultos desde la Terapia de Aceptación y Compromiso (ACT) y evaluaciones psicológicas para niños, adolescentes y adultos. Atención presencial y virtual.",
  locale: "es_PA",
  ogImage: "/images/og-image.jpg",
  ogImageAlt: "Katherina Ríos, psicóloga en Panamá",
} as const;
