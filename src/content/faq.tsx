import type { ReactNode } from "react";
import { formatPhone, whatsappUrl, type SiteConfig } from "@shared/config";
import { bookingCta } from "./site";

export interface FaqItem {
  question: string;
  /** Plain text, or a render function when the answer needs config-driven links. */
  answer: string | ((config: SiteConfig) => ReactNode);
}

export const faqSection = {
  heading: "Preguntas frecuentes",
} as const;

export const faqs: FaqItem[] = [
  {
    question: "¿Qué pasa en la primera sesión?",
    answer:
      "Nos conocemos, te explico cómo trabajaremos, conversamos sobre tu motivo de consulta y definimos la frecuencia de las sesiones.",
  },
  {
    question: "¿Qué población atiendes?",
    answer:
      "Realizo evaluaciones psicológicas a niños, adolescentes y adultos. La terapia individual está dirigida a adultos a partir de los 18 años.",
  },
  {
    question: "¿Cuánto dura una sesión?",
    answer:
      "La sesión individual dura de 45 a 55 minutos. Las sesiones de evaluación psicológica pueden requerir más tiempo, según las pruebas.",
  },
  {
    question: "¿Cuáles son los costos de las sesiones?",
    answer:
      "La sesión individual, presencial o virtual, cuesta $65.00. El costo de la evaluación psicológica varía según las pruebas que se apliquen.",
  },
  {
    question: "¿Qué formas de pago aceptas?",
    answer: "Acepto transferencia bancaria y Yappy.",
  },
  {
    question: "¿Cómo puedo agendar una sesión?",
    answer: (config) => (
      <>
        Puedes reservar tu cita directamente en mi{" "}
        <a href={config.bookingUrl} target="_blank" rel="noopener noreferrer">
          agenda en línea
        </a>
        , eligiendo el día y la hora que mejor te funcionen. Si lo prefieres, escríbeme por{" "}
        <a
          href={whatsappUrl(config, bookingCta.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp al {formatPhone(config)}
        </a>{" "}
        con tu nombre y motivo de consulta, y con gusto te indico los horarios disponibles.
      </>
    ),
  },
  {
    question: "¿Cómo preparo a mi hija o hijo para una evaluación?",
    answer:
      "Procura que llegue descansada/o y que haya comido. Explícale con palabras sencillas que haremos algunas actividades para conocerle mejor, y que no es un examen que se aprueba o se reprueba. Si usa lentes, que los traiga.",
  },
  {
    question: "¿Qué pasa si necesito cancelar o reprogramar?",
    answer:
      "Los imprevistos son parte de la vida. En estos casos, avísame con al menos 24 horas de antelación para reprogramar la sesión. Las cancelaciones con menos de 24 horas de aviso están sujetas a cobro, ya que ese espacio se reservó exclusivamente para ti.",
  },
  {
    question: "¿Lo que conversamos es confidencial?",
    answer:
      "Sí. La información se mantiene confidencial, con las excepciones que establecen la ley y la ética profesional, como un riesgo grave para ti o para otras personas.",
  },
];
