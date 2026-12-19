import { MessageCircle } from "lucide-react";
import { useSiteConfig } from "@/components/site-config";
import { bookingCta } from "@/content/site";
import { whatsappUrl } from "@shared/config";

/** Floating WhatsApp button (secondary booking channel). */
export function WhatsAppButton() {
  const config = useSiteConfig();
  return (
    <a
      href={whatsappUrl(config, bookingCta.whatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbeme por WhatsApp"
      data-testid="whatsapp-floating"
      className="fixed right-5 bottom-5 z-40 inline-flex size-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg shadow-black/20 transition-transform outline-none hover:scale-105 focus-visible:ring-4 focus-visible:ring-ring/50 motion-reduce:transition-none"
    >
      <MessageCircle className="size-7" aria-hidden="true" />
    </a>
  );
}
