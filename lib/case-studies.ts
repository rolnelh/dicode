// Les études de cas des projets : le contexte, les repères et le résultat.
// Elles complètent la page d'un projet (/projets/…) : components/projects/project-case-study.tsx
//
// Les projets sont rangés par adresse (slug), la même que dans lib/content.ts.
// Un projet sans étude de cas garde sa page simple.
// Règle : on n'écrit que ce qui est vérifiable (pas de chiffre inventé).
import type { Language } from "@/components/language-provider";

export type CaseStudyCopy = {
  /** Les repères affichés dans la bande sous l'en-tête : un intitulé et sa valeur */
  facts: { label: string; value: string }[];
  /** Le point de départ : le besoin du client */
  context: string;
  /** Les objectifs du site */
  goals: string[];
  /** Le résultat : des cartes avec un titre, un texte et parfois une image */
  results: { title: string; text: string; image?: { src: string; width: number; height: number; alt: string } }[];
};

export type CaseStudy = {
  /** Le nom du client dans lib/testimonials.ts, pour afficher son avis (facultatif) */
  testimonial?: string;
  /** L'image « de la maquette au site » (facultatif) */
  mockup?: { src: string; width: number; height: number };
  copy: Record<Language, CaseStudyCopy>;
};

export const caseStudies: Record<string, CaseStudy> = {
  "fiacre-studio": {
    testimonial: "Fiacre",
    mockup: { src: "/images/fiacre/maquette-complete.jpg", width: 1080, height: 1080 },
    copy: {
      fr: {
        facts: [
          { label: "Client", value: "Fiacre, photographe de portraits" },
          { label: "Mon rôle", value: "Maquette et développement" },
          { label: "Outils", value: "Next.js, React, Tailwind CSS" },
          { label: "Année", value: "2026" },
        ],
        context:
          "Fiacre est photographe de portraits, en studio comme en extérieur. Il voulait un site qui présente bien son travail et ses services, et qui permette à ses clients de réserver une séance simplement.",
        goals: [
          "Montrer le portfolio, rangé par séries",
          "Présenter les services et les occasions couvertes",
          "Faciliter la prise de rendez-vous, par réservation en ligne ou par WhatsApp",
        ],
        results: [
          {
            title: "Un site en ligne",
            text: "Le site est en ligne sur fiacrestudio.vercel.app et s’adapte au téléphone, à la tablette et à l’ordinateur.",
          },
          {
            title: "La réservation en ligne",
            text: "Le visiteur choisit un jour et un horaire, puis laisse ses coordonnées.",
            image: {
              src: "/images/fiacre/reservation.jpg",
              width: 848,
              height: 636,
              alt: "Fenêtre « Prenez rendez-vous » de Fiacre Studio : calendrier et créneaux horaires",
            },
          },
          {
            title: "Le contact toujours accessible",
            text: "Le bouton de réservation et WhatsApp restent visibles sur tout le site.",
          },
        ],
      },
      en: {
        facts: [
          { label: "Client", value: "Fiacre, portrait photographer" },
          { label: "My role", value: "Mockup and development" },
          { label: "Tools", value: "Next.js, React, Tailwind CSS" },
          { label: "Year", value: "2026" },
        ],
        context:
          "Fiacre is a portrait photographer working in the studio and outdoors. He wanted a website that presents his work and services well, and lets his clients book a session easily.",
        goals: [
          "Show the portfolio, organised by series",
          "Present the services and the occasions covered",
          "Make booking easy, online or through WhatsApp",
        ],
        results: [
          {
            title: "A live website",
            text: "The website is live at fiacrestudio.vercel.app and adapts to phones, tablets and computers.",
          },
          {
            title: "Online booking",
            text: "Visitors pick a day and a time slot, then leave their details.",
            image: {
              src: "/images/fiacre/reservation.jpg",
              width: 848,
              height: 636,
              alt: "Fiacre Studio “Book an appointment” dialog: calendar and time slots",
            },
          },
          {
            title: "Contact always within reach",
            text: "The booking button and WhatsApp stay visible across the whole website.",
          },
        ],
      },
    },
  },
};
