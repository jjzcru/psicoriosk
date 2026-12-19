import type { ComponentType, SVGProps } from "react";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { BookingButton } from "@/components/booking-button";
import { InstagramIcon } from "@/components/brand-icons";
import { useSiteConfig } from "@/components/site-config";
import { contact } from "@/content/contact";
import { bookingCta } from "@/content/site";
import { formatPhone, instagramUrl, whatsappUrl } from "@shared/config";

interface Channel {
  label: string;
  value: string;
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  external: boolean;
}

export function Contact() {
  const config = useSiteConfig();

  const channels: Channel[] = [
    {
      label: contact.labels.whatsapp,
      value: formatPhone(config),
      href: whatsappUrl(config, bookingCta.whatsappMessage),
      icon: MessageCircle,
      external: true,
    },
    {
      label: contact.labels.instagram,
      value: `@${config.instagramHandle}`,
      href: instagramUrl(config),
      icon: InstagramIcon,
      external: true,
    },
    {
      label: contact.labels.email,
      value: config.contactEmail,
      href: `mailto:${config.contactEmail}`,
      icon: Mail,
      external: false,
    },
  ];

  return (
    <section
      id="contacto"
      aria-labelledby="contact-title"
      className="bg-surface-soft py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="contact-title" className="text-3xl font-semibold sm:text-4xl">
            {contact.heading}
          </h2>
          <p className="mt-4 text-lg font-light text-muted-foreground">{contact.intro}</p>
          <p className="mt-2 inline-flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="size-4 text-primary" aria-hidden="true" />
            {contact.modality}
          </p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-3">
          {channels.map(({ label, value, href, icon: Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex h-full flex-col items-center gap-3 rounded-2xl border border-border bg-card p-6 text-center transition-colors outline-none hover:border-primary/40 focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <span className="inline-flex size-12 items-center justify-center rounded-full bg-secondary text-primary">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <span className="text-sm text-muted-foreground">{label}</span>
                <span className="font-medium break-all">{value}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-14 flex flex-col items-center gap-5 rounded-3xl bg-primary px-6 py-12 text-center text-primary-foreground">
          <p className="font-heading text-2xl sm:text-3xl">{contact.bookingPrompt}</p>
          <BookingButton
            variant="secondary"
            className="h-12 rounded-full bg-background px-6 text-base text-foreground hover:bg-background/90"
          />
        </div>
      </div>
    </section>
  );
}
