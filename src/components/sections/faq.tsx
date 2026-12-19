import { useSiteConfig } from "@/components/site-config";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqSection, faqs } from "@/content/faq";

export function Faq() {
  const config = useSiteConfig();

  return (
    <section id="preguntas" aria-labelledby="faq-title" className="py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-5">
        <h2 id="faq-title" className="text-center text-3xl font-semibold sm:text-4xl">
          {faqSection.heading}
        </h2>

        {/* hiddenUntilFound keeps closed answers in the server-rendered HTML
            (indexable, and reachable with the browser's find-in-page). */}
        <Accordion hiddenUntilFound className="mt-10">
          {faqs.map((item) => (
            <AccordionItem key={item.question} value={item.question}>
              <AccordionTrigger className="py-5 text-base font-semibold hover:no-underline">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-base leading-relaxed font-light text-muted-foreground [&_a]:font-medium [&_a]:text-primary">
                <p>{typeof item.answer === "string" ? item.answer : item.answer(config)}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
