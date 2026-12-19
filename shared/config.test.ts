import { describe, expect, it } from "vite-plus/test";
import cloudflareConfig from "../cloudflare.config";
import { formatPhone, instagramUrl, whatsappUrl, type SiteConfigEnv } from "./config";
import { parseSiteConfig } from "./config-schema";

const env: SiteConfigEnv = {
  SITE_URL: "https://example.test/",
  BOOKING_URL: "https://booking.example.test/abc",
  WHATSAPP_NUMBER: "50760001234",
  INSTAGRAM_HANDLE: "some.handle",
  CONTACT_EMAIL: "hola@example.test",
};

describe("parseSiteConfig", () => {
  it("maps env vars and strips the trailing slash from SITE_URL", () => {
    expect(parseSiteConfig(env)).toEqual({
      siteUrl: "https://example.test",
      bookingUrl: "https://booking.example.test/abc",
      whatsappNumber: "50760001234",
      instagramHandle: "some.handle",
      contactEmail: "hola@example.test",
      cfWebAnalyticsToken: "",
    });
  });

  it.each([
    ["BOOKING_URL", "not a url"],
    ["WHATSAPP_NUMBER", "+507 6000-1234"],
    ["INSTAGRAM_HANDLE", "@with-at"],
    ["CONTACT_EMAIL", "nope"],
  ] as const)("rejects an invalid %s", (key, value) => {
    expect(() => parseSiteConfig({ ...env, [key]: value })).toThrow();
  });

  it("accepts the values committed in cloudflare.config.ts", () => {
    const vars = Object.fromEntries(
      Object.entries(cloudflareConfig.worker.env ?? {}).map(([key, binding]) => [
        key,
        (binding as { value: string }).value,
      ]),
    ) as unknown as SiteConfigEnv;
    expect(() => parseSiteConfig(vars)).not.toThrow();
  });
});

describe("link helpers", () => {
  const config = parseSiteConfig(env);

  it("builds wa.me links, with an optional encoded message", () => {
    expect(whatsappUrl(config)).toBe("https://wa.me/50760001234");
    expect(whatsappUrl(config, "Hola, ¿cómo estás?")).toBe(
      "https://wa.me/50760001234?text=Hola%2C%20%C2%BFc%C3%B3mo%20est%C3%A1s%3F",
    );
  });

  it("builds the Instagram profile URL", () => {
    expect(instagramUrl(config)).toBe("https://www.instagram.com/some.handle/");
  });

  it("formats Panama numbers as +507 XXXX-XXXX", () => {
    expect(formatPhone(config)).toBe("+507 6000-1234");
    expect(formatPhone({ ...config, whatsappNumber: "15551234567" })).toBe("+15551234567");
  });
});
