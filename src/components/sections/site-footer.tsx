import { LifeBuoy } from "lucide-react";
import { footer } from "@/content/contact";
import { navigation, person } from "@/content/site";

/**
 * Read at render time on purpose: in Cloudflare Workers, Date at module scope
 * (outside a request) returns the Unix epoch, which would print "1970".
 */
function currentYear(): number {
  return new Date().getFullYear();
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-heading text-xl font-semibold text-primary">{person.name}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {person.role} · {person.license}
            </p>
          </div>
          <nav aria-label="Pie de página">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-muted-foreground hover:text-primary">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p
          role="note"
          className="mt-10 flex gap-3 rounded-2xl bg-secondary p-4 text-sm leading-relaxed text-secondary-foreground"
        >
          <LifeBuoy className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          {footer.crisisNotice}
        </p>

        <p className="mt-8 text-xs text-muted-foreground">
          © {currentYear()} {person.name}. {footer.rights}
        </p>
      </div>
    </footer>
  );
}
