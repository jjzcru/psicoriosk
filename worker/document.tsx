import { Link, ReactRefresh, Script, ViteClient } from "vite-ssr-components/react";
import { SITE_CONFIG_ELEMENT_ID, type SiteConfig } from "@shared/config";
import { seo } from "@/content/site";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import { buildJsonLd, serializeForScript } from "./seo";

/**
 * Full HTML document rendered by the Worker. Only #root is hydrated on the
 * client (src/entry-client.tsx); everything else here is static markup.
 *
 * `appHtml` is <Root> rendered as its own React root (see worker/app.tsx):
 * rendering <App> inline here would give its useId() values a different tree
 * position than the client's hydrateRoot(#root), causing hydration mismatches.
 */
export function Document({
  config,
  appHtml,
  nonce,
}: {
  config: SiteConfig;
  appHtml: string;
  nonce?: string;
}) {
  const canonical = `${config.siteUrl}/`;
  const ogImage = `${config.siteUrl}${seo.ogImage}`;

  return (
    <html lang="es-PA">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <link rel="canonical" href={canonical} />
        <meta name="theme-color" content="#1848a0" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />

        <meta property="og:type" content="website" />
        <meta property="og:locale" content={seo.locale} />
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={seo.ogImageAlt} />
        <meta name="twitter:card" content="summary_large_image" />

        {/* Must run before first paint: applies the stored/system theme. */}
        <script nonce={nonce} dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />

        <ViteClient />
        <ReactRefresh />
        <Link href="/src/styles.css" rel="stylesheet" />
        <Script src="/src/entry-client.tsx" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeForScript(buildJsonLd(config)) }}
        />
      </head>
      <body>
        <div id="root" dangerouslySetInnerHTML={{ __html: appHtml }} />
        <script
          id={SITE_CONFIG_ELEMENT_ID}
          type="application/json"
          dangerouslySetInnerHTML={{ __html: serializeForScript(config) }}
        />
        {config.cfWebAnalyticsToken ? (
          <script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: config.cfWebAnalyticsToken })}
          />
        ) : null}
      </body>
    </html>
  );
}
