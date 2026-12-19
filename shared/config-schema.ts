import { z } from "zod";
import type { SiteConfig, SiteConfigEnv } from "./config";

/** Validation for the Worker env. Server-only: keeps zod out of the client bundle. */
export const siteConfigSchema = z.object({
  siteUrl: z.url().transform((url) => url.replace(/\/+$/, "")),
  bookingUrl: z.url(),
  whatsappNumber: z.string().regex(/^\d{8,15}$/, "Digits only, including country code"),
  instagramHandle: z.string().regex(/^[A-Za-z0-9._]{1,30}$/),
  contactEmail: z.email(),
  cfWebAnalyticsToken: z.string().default(""),
}) satisfies z.ZodType<SiteConfig, unknown>;

/** Throws a ZodError listing every invalid variable when the env is misconfigured. */
export function parseSiteConfig(env: SiteConfigEnv): SiteConfig {
  return siteConfigSchema.parse({
    siteUrl: env.SITE_URL,
    bookingUrl: env.BOOKING_URL,
    whatsappNumber: env.WHATSAPP_NUMBER,
    instagramHandle: env.INSTAGRAM_HANDLE,
    contactEmail: env.CONTACT_EMAIL,
    cfWebAnalyticsToken: env.CF_WEB_ANALYTICS_TOKEN ?? "",
  });
}
