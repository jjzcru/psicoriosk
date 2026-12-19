import { createApp } from "./app";

/**
 * Cloudflare Worker entry point (`worker.entrypoint` in cloudflare.config.ts).
 * Static files are served by Workers Static Assets before this runs; the
 * Worker handles "/", robots.txt, sitemap.xml and redirects.
 */
export default createApp({ contentSecurityPolicy: import.meta.env.PROD });
