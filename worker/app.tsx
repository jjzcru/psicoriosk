import { Hono } from "hono";
import { NONCE, secureHeaders, type SecureHeadersVariables } from "hono/secure-headers";
import { renderToReadableStream, renderToString } from "react-dom/server";
import type { SiteConfig, SiteConfigEnv } from "@shared/config";
import { parseSiteConfig } from "@shared/config-schema";
import { Root } from "@/root";
import { Document } from "./document";
import { robotsTxt, sitemapXml } from "./seo";

type AppEnv = {
  Bindings: SiteConfigEnv;
  Variables: SecureHeadersVariables & { config: SiteConfig };
};

export interface AppOptions {
  /**
   * Send a Content-Security-Policy header. Enabled in production only: in
   * development Vite injects inline scripts (React Refresh) without a nonce.
   */
  contentSecurityPolicy: boolean;
}

// The HTML carries a per-request CSP nonce, so it must never be served from a
// shared cache. Static assets (hashed) are cached by Workers Static Assets.
const HTML_CACHE_CONTROL = "no-cache";

export function createApp({ contentSecurityPolicy }: AppOptions) {
  const app = new Hono<AppEnv>();

  // Validate the runtime config once per request (cheap) so a typo in
  // cloudflare.config.ts fails loudly instead of rendering broken links.
  app.use(async (c, next) => {
    c.set("config", parseSiteConfig(c.env));
    await next();
  });

  // www.<domain> → <domain> (canonical host = SITE_URL).
  app.use(async (c, next) => {
    const url = new URL(c.req.url);
    if (url.hostname.startsWith("www.")) {
      const target = new URL(url.pathname + url.search, c.get("config").siteUrl);
      return c.redirect(target.toString(), 301);
    }
    await next();
  });

  app.use(
    secureHeaders({
      referrerPolicy: "strict-origin-when-cross-origin",
      crossOriginEmbedderPolicy: false,
      permissionsPolicy: { camera: [], microphone: [], geolocation: [] },
      ...(contentSecurityPolicy
        ? {
            contentSecurityPolicy: {
              defaultSrc: ["'self'"],
              baseUri: ["'self'"],
              objectSrc: ["'none'"],
              frameAncestors: ["'none'"],
              formAction: ["'none'"],
              imgSrc: ["'self'", "data:"],
              fontSrc: ["'self'"],
              // Base UI sets CSS custom properties through style attributes.
              styleSrc: ["'self'", "'unsafe-inline'"],
              scriptSrc: ["'self'", NONCE, "https://static.cloudflareinsights.com"],
              connectSrc: ["'self'", "https://cloudflareinsights.com"],
              upgradeInsecureRequests: [],
            },
          }
        : {}),
    }),
  );

  app.get("/", async (c) => {
    const config = c.get("config");
    const appHtml = renderToString(<Root config={config} />);
    const stream = await renderToReadableStream(
      <Document config={config} appHtml={appHtml} nonce={c.get("secureHeadersNonce")} />,
      {
        nonce: c.get("secureHeadersNonce"),
        onError(error) {
          console.error("SSR error", error);
        },
      },
    );
    return c.body(stream, 200, {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": HTML_CACHE_CONTROL,
    });
  });

  app.get("/robots.txt", (c) => c.text(robotsTxt(c.get("config"))));

  app.get("/sitemap.xml", (c) =>
    c.body(sitemapXml(c.get("config")), 200, { "Content-Type": "application/xml; charset=utf-8" }),
  );

  // A real 404 (not a redirect to "/"), so search engines don't index
  // unknown URLs as duplicates of the home page.
  app.notFound((c) =>
    c.html(
      '<!doctype html><html lang="es-PA"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Página no encontrada</title><body style="font-family:system-ui,sans-serif;display:grid;place-items:center;min-height:100vh;margin:0;color:#0f1f3d"><main style="text-align:center"><h1>Página no encontrada</h1><p><a href="/" style="color:#1848a0">Volver al inicio</a></p></main></body></html>',
      404,
    ),
  );

  app.onError((error, c) => {
    console.error(error);
    return c.text("Error interno del servidor", 500);
  });

  return app;
}
