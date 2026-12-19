import { createContext, use, type ReactNode } from "react";
import type { SiteConfig } from "@shared/config";

const SiteConfigContext = createContext<SiteConfig | null>(null);

export function SiteConfigProvider({
  config,
  children,
}: {
  config: SiteConfig;
  children: ReactNode;
}) {
  return <SiteConfigContext value={config}>{children}</SiteConfigContext>;
}

/** Runtime config (booking URL, WhatsApp, Instagram, email...). */
export function useSiteConfig(): SiteConfig {
  const config = use(SiteConfigContext);
  if (!config) throw new Error("useSiteConfig must be used inside <SiteConfigProvider>");
  return config;
}
