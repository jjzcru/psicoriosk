import {
  Building2,
  CalendarCheck,
  ClipboardList,
  Compass,
  HeartHandshake,
  Presentation,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const servicesSection = {
  heading: "Servicios",
  intro: "Acompañamiento psicológico para personas, familias, instituciones y empresas.",
} as const;

export const services: Service[] = [
  {
    title: "Terapia individual",
    description:
      "Sesiones para explorar tus emociones, pensamientos, creencias y comportamientos, enfocadas en reconocer tus necesidades y en la construcción de cambios.",
    icon: HeartHandshake,
  },
  {
    title: "Evaluación psicológica",
    description:
      "Dirigida a niños, adolescentes y adultos mediante entrevista, aplicación de pruebas psicológicas y elaboración de informe.",
    icon: ClipboardList,
  },
  {
    title: "Talleres y charlas",
    description:
      "Orientados a la prevención y promoción de la salud mental para grupos, instituciones y empresas.",
    icon: Presentation,
  },
  {
    title: "Orientación vocacional",
    description:
      "Para quienes están eligiendo carrera o piensan realizar un cambio profesional. Exploramos intereses, habilidades y valores para tomar una decisión con mayor claridad.",
    icon: Compass,
  },
  {
    title: "Planes corporativos",
    description:
      "Para empresas que quieren cuidar la salud mental de su equipo o conocer el estado del ambiente laboral.",
    icon: Building2,
  },
  {
    title: "Programa de organización personal",
    description:
      "Aprende a organizar tu tiempo con Google Calendar, para que tu semana tenga espacio para tus responsabilidades, tu descanso y lo que de verdad te importa.",
    icon: CalendarCheck,
  },
];
