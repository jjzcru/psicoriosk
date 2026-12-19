import { BookingButton } from "@/components/booking-button";
import { Portrait } from "@/components/portrait";
import { buttonVariants } from "@/components/ui/button";
import { hero } from "@/content/hero";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="bg-hero">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-24">
        <div>
          <p className="mb-4 text-sm font-medium tracking-wide text-primary">{hero.eyebrow}</p>
          <h1
            id="hero-title"
            className="text-4xl leading-tight font-semibold text-foreground sm:text-5xl lg:text-6xl"
          >
            {hero.title}
          </h1>
          <p className="mt-6 text-lg leading-relaxed font-light text-muted-foreground">
            {hero.summary}
          </p>
          <p className="mt-4 font-heading text-xl text-primary italic">{hero.closing}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <BookingButton className="h-12 rounded-full px-6 text-base" />
            <a
              href={hero.secondaryCta.href}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 rounded-full px-6 text-base",
              )}
            >
              {hero.secondaryCta.label}
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div
            aria-hidden="true"
            className="absolute -inset-4 -z-0 rotate-3 rounded-[2.5rem] bg-brand-sky/60 dark:bg-brand-sky/15"
          />
          <div className="relative overflow-hidden rounded-[2rem] shadow-xl shadow-brand-blue/10">
            <Portrait alt={hero.image.alt} sizes="(min-width: 768px) 28rem, 90vw" priority />
          </div>
        </div>
      </div>
    </section>
  );
}
