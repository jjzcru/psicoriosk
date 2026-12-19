import { useState } from "react";
import { Menu } from "lucide-react";
import { BookingButton } from "@/components/booking-button";
import { ThemeToggle } from "@/components/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { navigation, person } from "@/content/site";
import { cn } from "@/lib/utils";

function Brand() {
  return (
    <a href="#inicio" className="flex flex-col leading-tight outline-none focus-visible:underline">
      <span className="font-heading text-xl font-semibold text-primary">{person.name}</span>
      <span className="text-xs tracking-[0.2em] text-muted-foreground uppercase">
        {person.role}
      </span>
    </a>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-5">
        <Brand />

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-7 text-sm font-medium">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-foreground/80 transition-colors hover:text-primary"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <BookingButton size="lg" className="hidden rounded-full px-4 sm:inline-flex" />

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger
              aria-label="Abrir menú"
              className={cn(buttonVariants({ variant: "ghost", size: "icon-lg" }), "md:hidden")}
            >
              <Menu aria-hidden="true" />
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle className="font-heading text-lg">{person.name}</SheetTitle>
              </SheetHeader>
              <nav aria-label="Móvil" className="px-4">
                <ul className="flex flex-col gap-1 text-base">
                  {navigation.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="block rounded-lg px-3 py-2.5 hover:bg-muted"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="px-4 pb-6">
                <BookingButton className="w-full rounded-full" />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
