import { instagramUrl, type SiteConfig } from "@shared/config";
import { person, seo } from "@/content/site";
import { services } from "@/content/services";

/**
 * schema.org structured data. schema.org has no "Psychologist" type, so the
 * practice is described as a ProfessionalService (a LocalBusiness subtype)
 * provided by a Person.
 */
export function buildJsonLd(config: SiteConfig): Record<string, unknown> {
  const personId = `${config.siteUrl}/#person`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: person.name,
        honorificPrefix: "Lcda.",
        jobTitle: person.role,
        image: `${config.siteUrl}${seo.ogImage}`,
        url: config.siteUrl,
        email: config.contactEmail,
        telephone: `+${config.whatsappNumber}`,
        sameAs: [instagramUrl(config)],
        alumniOf: { "@type": "CollegeOrUniversity", name: "Universidad Latina de Panamá" },
        knowsLanguage: "es",
      },
      {
        "@type": "ProfessionalService",
        "@id": `${config.siteUrl}/#practice`,
        name: `${person.name} · ${person.role}`,
        description: seo.description,
        slogan: person.slogan,
        url: config.siteUrl,
        image: `${config.siteUrl}${seo.ogImage}`,
        email: config.contactEmail,
        telephone: `+${config.whatsappNumber}`,
        areaServed: { "@type": "Country", name: "Panamá" },
        address: { "@type": "PostalAddress", addressCountry: "PA" },
        founder: { "@id": personId },
        sameAs: [instagramUrl(config)],
        knowsAbout: services.map((service) => service.title),
        potentialAction: {
          "@type": "ReserveAction",
          target: config.bookingUrl,
        },
      },
    ],
  };
}

/** Serializes JSON for embedding inside a <script> element. */
export function serializeForScript(value: unknown): string {
  return JSON.stringify(value)
    .replaceAll("<", "\\u003c")
    .replaceAll(">", "\\u003e")
    .replaceAll("&", "\\u0026")
    .replaceAll(" ", "\\u2028")
    .replaceAll(" ", "\\u2029");
}

export function robotsTxt(config: SiteConfig): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${config.siteUrl}/sitemap.xml\n`;
}

export function sitemapXml(config: SiteConfig): string {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    `  <url><loc>${config.siteUrl}/</loc></url>`,
    "</urlset>",
    "",
  ].join("\n");
}
