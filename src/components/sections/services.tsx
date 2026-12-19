import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { services, servicesSection } from "@/content/services";

export function Services() {
  return (
    <section
      id="servicios"
      aria-labelledby="services-title"
      className="bg-surface-soft py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="services-title" className="text-3xl font-semibold sm:text-4xl">
            {servicesSection.heading}
          </h2>
          <p className="mt-4 text-lg font-light text-muted-foreground">{servicesSection.intro}</p>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, description, icon: Icon }) => (
            <li key={title}>
              <Card className="h-full transition-shadow hover:shadow-lg hover:shadow-brand-blue/5">
                <CardHeader>
                  <span className="mb-3 inline-flex size-12 items-center justify-center rounded-2xl bg-secondary text-primary">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <CardTitle className="font-heading text-xl">
                    <h3>{title}</h3>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="leading-relaxed font-light text-muted-foreground">{description}</p>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
