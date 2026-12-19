import type { SiteConfig } from "@shared/config";
import { SiteConfigProvider } from "@/components/site-config";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { SiteFooter } from "@/components/sections/site-footer";
import { SiteHeader } from "@/components/sections/site-header";

/**
 * The whole page. Each section is a self-contained component: to reorder the
 * page, reorder the lines below — nothing else depends on the order.
 */
export function App({ config }: { config: SiteConfig }) {
  return (
    <SiteConfigProvider config={config}>
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Services />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
      <WhatsAppButton />
    </SiteConfigProvider>
  );
}
