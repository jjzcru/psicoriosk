import { hydrateRoot } from "react-dom/client";
import { SITE_CONFIG_ELEMENT_ID, type SiteConfig } from "@shared/config";
import { Root } from "./root";

// The Worker validates the config and serializes it into the page (see
// worker/document.tsx); reuse it as-is so the client renders exactly what the
// server rendered.
const configElement = document.getElementById(SITE_CONFIG_ELEMENT_ID);
const root = document.getElementById("root");

if (configElement && root) {
  const config = JSON.parse(configElement.textContent ?? "{}") as SiteConfig;
  hydrateRoot(root, <Root config={config} />);
}
