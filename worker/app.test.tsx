import { describe, expect, it } from "vite-plus/test";
import type { SiteConfigEnv } from "@shared/config";
import { createApp } from "./app";

// Deliberately different from the production values, to prove nothing is
// hard-coded: every link must come from the env.
const env: SiteConfigEnv = {
  SITE_URL: "https://example.test",
  BOOKING_URL: "https://booking.example.test/abc",
  WHATSAPP_NUMBER: "50760001234",
  INSTAGRAM_HANDLE: "some.handle",
  CONTACT_EMAIL: "hola@example.test",
  CF_WEB_ANALYTICS_TOKEN: "",
};

const app = createApp({ contentSecurityPolicy: false });

describe("GET /", () => {
  it("server-renders the page in Spanish with config-driven links", async () => {
    const res = await app.request("https://example.test/", {}, env);
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toContain("text/html");

    const html = await res.text();
    expect(html).toMatch(/^<!DOCTYPE html><html lang="es-PA">/);
    expect(html).toContain("<title>Katherina Ríos | Psicóloga en Panamá</title>");
    expect(html).toContain('href="https://booking.example.test/abc"');
    expect(html).toContain("https://wa.me/50760001234");
    expect(html).toContain("https://www.instagram.com/some.handle/");
    expect(html).toContain("mailto:hola@example.test");
    expect(html).toContain('<link rel="canonical" href="https://example.test/"/>');
    expect(html).not.toContain("calendar.app.google");
  });

  it("includes every section, closed FAQ answers and structured data", async () => {
    const html = await (await app.request("https://example.test/", {}, env)).text();
    for (const id of ["inicio", "sobre-mi", "servicios", "preguntas", "contacto"]) {
      expect(html).toContain(`id="${id}"`);
    }
    // hiddenUntilFound: answers are in the HTML even while collapsed.
    expect(html).toContain("La sesión individual, presencial o virtual, cuesta $65.00");
    expect(html).toContain('<script type="application/ld+json">');
    expect(html).toContain('"@type":"ProfessionalService"');
  });

  it("serializes the config for hydration without breaking out of the script tag", async () => {
    const res = await app.request(
      "https://example.test/",
      {},
      { ...env, BOOKING_URL: "https://booking.example.test/</script><script>alert(1)</script>" },
    );
    const html = await res.text();
    expect(html).toContain('<script id="site-config" type="application/json">');
    expect(html).not.toContain("</script><script>alert(1)");
  });

  it("renders the Cloudflare Web Analytics beacon only when a token is set", async () => {
    const without = await (await app.request("https://example.test/", {}, env)).text();
    expect(without).not.toContain("cloudflareinsights");

    const withToken = await (
      await app.request("https://example.test/", {}, { ...env, CF_WEB_ANALYTICS_TOKEN: "tok123" })
    ).text();
    expect(withToken).toContain("https://static.cloudflareinsights.com/beacon.min.js");
    expect(withToken).toContain("tok123");
  });

  it("sends security headers, and a nonce-based CSP when enabled", async () => {
    const res = await createApp({ contentSecurityPolicy: true }).request(
      "https://example.test/",
      {},
      env,
    );
    expect(res.headers.get("x-content-type-options")).toBe("nosniff");
    const csp = res.headers.get("content-security-policy") ?? "";
    const nonce = /'nonce-([^']+)'/.exec(csp)?.[1];
    expect(nonce).toBeTruthy();
    expect(await res.text()).toContain(`<script nonce="${nonce}">`);
  });

  it("fails loudly when the config is invalid", async () => {
    const res = await app.request("https://example.test/", {}, { ...env, BOOKING_URL: "nope" });
    expect(res.status).toBe(500);
  });
});

describe("other routes", () => {
  it("redirects www to the canonical host, keeping path and query", async () => {
    const res = await app.request("https://www.example.test/robots.txt?x=1", {}, env);
    expect(res.status).toBe(301);
    expect(res.headers.get("location")).toBe("https://example.test/robots.txt?x=1");
  });

  it("serves robots.txt pointing at the sitemap", async () => {
    const res = await app.request("https://example.test/robots.txt", {}, env);
    expect(await res.text()).toContain("Sitemap: https://example.test/sitemap.xml");
  });

  it("serves sitemap.xml with the canonical URL", async () => {
    const res = await app.request("https://example.test/sitemap.xml", {}, env);
    expect(res.headers.get("content-type")).toContain("application/xml");
    expect(await res.text()).toContain("<loc>https://example.test/</loc>");
  });

  it("returns a real 404 for unknown paths", async () => {
    const res = await app.request("https://example.test/no-existe", {}, env);
    expect(res.status).toBe(404);
    expect(await res.text()).toContain("Página no encontrada");
  });
});
