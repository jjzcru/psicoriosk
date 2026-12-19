import path from "node:path";
import { cloudflare } from "@cloudflare/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import ssrPlugin from "vite-ssr-components/plugin";
import { defineConfig } from "vite-plus";

// The Cloudflare plugin boots workerd and cannot run inside Vitest; tests
// exercise the Hono app directly (app.request) in Node instead.
const isTest = Boolean(process.env.VITEST);

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    // Runs worker/index.ts (Hono) inside workerd during `vp dev`, and builds it
    // as the Worker bundle for production. See docs/adr/0002.
    !isTest && cloudflare(),
    // Detects the <Script>/<Link> entries used in worker/document.tsx, adds
    // them as client build inputs, and resolves their hashed paths from the
    // manifest at runtime. Also hot-reloads server-rendered HTML in dev.
    !isTest &&
      ssrPlugin({
        entry: { target: "worker/**/*.tsx" },
        hotReload: { target: ["worker/**/*.ts", "worker/**/*.tsx", "shared/**/*.ts"] },
      }),
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
      "@shared": path.resolve(import.meta.dirname, "./shared"),
    },
  },
  build: {
    target: "esnext",
  },
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: "worker",
          environment: "node",
          include: ["worker/**/*.test.{ts,tsx}", "shared/**/*.test.ts"],
        },
      },
      {
        extends: true,
        test: {
          name: "unit",
          environment: "jsdom",
          include: ["src/**/*.test.{ts,tsx}"],
          setupFiles: ["./vitest.setup.ts"],
        },
      },
    ],
  },
});
