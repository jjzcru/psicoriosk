import { Check } from "lucide-react";
import { Portrait } from "@/components/portrait";
import { about } from "@/content/about";
import { person } from "@/content/site";

export function About() {
  return (
    <section id="sobre-mi" aria-labelledby="about-title" className="py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        <aside className="flex flex-col items-center text-center md:items-start md:text-left">
          <div className="size-44 overflow-hidden rounded-full border-4 border-brand-sky shadow-lg md:size-52">
            <Portrait
              alt={about.image.alt}
              sizes="13rem"
              className="aspect-square object-[50%_20%]"
            />
          </div>
          <p className="mt-6 font-heading text-2xl font-semibold">{person.fullTitle}</p>
          <p className="mt-1 text-muted-foreground">
            {person.role} · {person.license}
          </p>
          <p className="mt-3 font-heading text-lg text-primary italic">{person.slogan}.</p>

          <ul className="mt-8 w-full space-y-3 text-left text-sm">
            {about.highlights.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <Check className="size-3.5" aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </aside>

        <div>
          <h2 id="about-title" className="text-3xl font-semibold sm:text-4xl">
            {about.heading}
          </h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed font-light text-muted-foreground">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-border bg-surface-soft p-6">
            <h3 className="text-xl font-semibold text-primary">{about.approach.title}</h3>
            <p className="mt-2 leading-relaxed font-light">{about.approach.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
