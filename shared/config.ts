/**
 * Runtime configuration for the site. Every external URL or contact detail
 * the page links to comes from here — never hard-coded in components.
 *
 * Source of truth: `worker.env` in cloudflare.config.ts (or the Worker's
 * variables in the Cloudflare dashboard). The Worker validates `c.env` with
 * the schema in ./config-schema.ts and passes the result to React through
 * <SiteConfigProvider>; the client reads the same object back from a
 * serialized <script> tag to hydrate.
 *
 * This module is imported by client code, so it must stay free of zod.
 */
export interface SiteConfig {
  /** Canonical origin, without trailing slash. */
  siteUrl: string;
  /** Online booking page (Google Calendar appointment schedule). */
  bookingUrl: string;
  /** WhatsApp number in international format, digits only (e.g. 50768301504). */
  whatsappNumber: string;
  /** Instagram handle without the leading "@". */
  instagramHandle: string;
  contactEmail: string;
  /** Cloudflare Web Analytics token; empty string disables the beacon. */
  cfWebAnalyticsToken: string;
}

/** The Worker env vars the site config is built from. */
export interface SiteConfigEnv {
  SITE_URL: string;
  BOOKING_URL: string;
  WHATSAPP_NUMBER: string;
  INSTAGRAM_HANDLE: string;
  CONTACT_EMAIL: string;
  CF_WEB_ANALYTICS_TOKEN?: string;
}

/** Id of the <script type="application/json"> tag that carries the config to the client. */
export const SITE_CONFIG_ELEMENT_ID = "site-config";

/** `wa.me` deep link, optionally with a pre-filled message. */
export function whatsappUrl(config: SiteConfig, message?: string): string {
  const base = `https://wa.me/${config.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function instagramUrl(config: SiteConfig): string {
  return `https://www.instagram.com/${config.instagramHandle}/`;
}

/** Human-readable Panama phone number, e.g. "+507 6830-1504". */
export function formatPhone(config: SiteConfig): string {
  const digits = config.whatsappNumber;
  if (digits.startsWith("507") && digits.length === 11) {
    return `+507 ${digits.slice(3, 7)}-${digits.slice(7)}`;
  }
  return `+${digits}`;
}
