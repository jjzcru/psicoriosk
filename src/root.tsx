import { StrictMode } from "react";
import type { SiteConfig } from "@shared/config";
import { App } from "./App";

/**
 * The React root, shared by the server render (worker/app.tsx) and the client
 * hydration (src/entry-client.tsx) so both produce the exact same tree.
 */
export function Root({ config }: { config: SiteConfig }) {
  return (
    <StrictMode>
      <App config={config} />
    </StrictMode>
  );
}
