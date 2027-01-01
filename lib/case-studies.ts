// Les études de cas des projets : le contexte, les repères et le résultat.
// Elles complètent la page d'un projet (/projets/…) : components/projects/project-case-study.tsx
//
// Les projets sont rangés par adresse (slug), la même que dans lib/content.ts.
// Un projet sans étude de cas garde sa page simple.
// Règle : on n'écrit que ce qui est vérifiable (pas de chiffre inventé).
import type { Language } from "@/components/language-provider";

export type CaseStudyCopy = {
  /** Les repères affichés dans la bande sous l'en-tête : un intitulé et sa valeur */
  /** Les repères. « tools » : les outils, affichés avec leur logo (fichiers public/icons/<icon>.svg) */
  facts: { label: string; value: string; tools?: Tool[] }[];
  /** Le point de départ : le besoin du client */
  context: string;
  /** Les objectifs du site */
  goals: string[];
  /** Le résultat : des cartes avec un titre, un texte et parfois une image */
  results: { title: string; text: string; image?: { src: string; width: number; height: number; alt: string } }[];
};

// Une image : son adresse, sa taille et son texte alternatif dans chaque langue
type CaseImage = { src: string; width: number; height: number; alt: Record<Language, string> };

// Un outil : son nom et le nom de son logo dans public/icons/
type Tool = { name: string; icon: string };

// Les outils de chaque projet, partagés entre le français et l'anglais
const fiacreTools: Tool[] = [
  { name: "Next.js", icon: "nextdotjs" },
  { name: "React", icon: "react" },
  { name: "Tailwind CSS", icon: "tailwindcss" },
];
const gozemTools: Tool[] = [
  { name: "HTML", icon: "html5" },
  { name: "CSS", icon: "css" },
  { name: "JavaScript", icon: "javascript" },
  { name: "Tailwind CSS", icon: "tailwindcss" },
];
const baobabTools: Tool[] = [
  { name: "Figma", icon: "figma" },
  { name: "Next.js", icon: "nextdotjs" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "Tailwind CSS", icon: "tailwindcss" },
];

export type CaseStudy = {
  /** Le nom du client dans lib/testimonials.ts, pour afficher son avis (facultatif) */
  testimonial?: string;
  /** L'image « de la maquette au site » (facultatif) */
  mockup?: { src: string; width: number; height: number };
  /** Pour une refonte : l'accueil avant et après, côte à côte, avec un lien vers chaque page entière */
  beforeAfter?: { before: CaseImage; after: CaseImage; beforeFull: string; afterFull: string };
  /** Quelques sections du site, chacune avec une légende courte */
  sections?: (CaseImage & { caption: Record<Language, string> })[];
  /** La suite du projet : une carte qui mène vers un autre projet lié (par exemple l'application mobile) */
  followUp?: { href: string; image: CaseImage; title: Record<Language, string>; text: Record<Language, string> };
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
          { label: "Outils", value: "Next.js, React, Tailwind CSS", tools: fiacreTools },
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
          { label: "Tools", value: "Next.js, React, Tailwind CSS", tools: fiacreTools },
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
  gozem: {
    beforeAfter: {
      before: {
        src: "/images/gozem-before-hero.jpg",
        width: 1165,
        height: 747,
        alt: {
          fr: "Accueil du site officiel Gozem Bénin : grand titre sur fond gris et bande verte « Téléchargez l’application »",
          en: "Official Gozem Benin homepage: large headline on a grey background and a green “Download the app” banner",
        },
      },
      after: {
        src: "/images/gozem-after-hero.jpg",
        width: 1165,
        height: 747,
        alt: {
          fr: "Accueil de ma refonte Gozem : titre « Simplifie votre quotidien », deux boutons et un téléphone avec un trajet",
          en: "Homepage of my Gozem redesign: “Simplify your daily life” headline, two buttons and a phone showing a route",
        },
      },
      beforeFull: "/images/gozem-before-full.jpg",
      afterFull: "/images/gozem-after-full.jpg",
    },
    sections: [
      {
        src: "/images/gozem/accueil.jpg",
        width: 1600,
        height: 783,
        alt: {
          fr: "Accueil de la refonte Gozem : « Votre trajet, en quelques clics. » sur une photo de chauffeurs Gozem",
          en: "Gozem redesign homepage: “Your ride, in a few clicks.” over a photo of Gozem drivers",
        },
        caption: { fr: "L’accueil en carrousel : trajet, livraison et paiement", en: "The homepage carousel: rides, delivery and payment" },
      },
      {
        src: "/images/gozem/services.jpg",
        width: 1600,
        height: 1040,
        alt: {
          fr: "Section des services de la refonte Gozem, rangés en Mobilité, Livraisons et Achats digitaux",
          en: "Gozem redesign services section, grouped into Mobility, Deliveries and Digital purchases",
        },
        caption: { fr: "Les services rangés par usage", en: "Services grouped by use" },
      },
      {
        src: "/images/gozem/chiffres.jpg",
        width: 1600,
        height: 1048,
        alt: {
          fr: "Section « Gozem en quelques chiffres » sur un fond dégradé vert",
          en: "“Gozem in numbers” section on a green gradient background",
        },
        caption: { fr: "Les chiffres clés sur un dégradé vert", en: "Key figures on a green gradient" },
      },
      {
        src: "/images/gozem/plateforme.jpg",
        width: 1600,
        height: 1016,
        alt: {
          fr: "Section « Votre plateforme de service la plus fiable » : un téléphone entouré de Sécurité, Rapidité et Innovation",
          en: "“Your most reliable service platform” section: a phone surrounded by Security, Speed and Innovation",
        },
        caption: { fr: "Les points forts autour de l’application", en: "Key strengths around the app" },
      },
      {
        src: "/images/gozem/avis.jpg",
        width: 1600,
        height: 586,
        alt: {
          fr: "Section « Ce que disent nos clients » : des bulles d’avis courts avec des étoiles",
          en: "“What our customers say” section: short review bubbles with stars",
        },
        caption: { fr: "Les avis présentés en bulles courtes", en: "Reviews shown as short bubbles" },
      },
    ],
    copy: {
      fr: {
        facts: [
          { label: "Type", value: "Refonte personnelle, non officielle" },
          { label: "Mon rôle", value: "Design et intégration" },
          { label: "Outils", value: "HTML, CSS, JavaScript, Tailwind CSS", tools: gozemTools },
          { label: "Année", value: "2025" },
        ],
        context:
          "Gozem est une application de déplacements, de livraison et de paiement, présente au Bénin. Son site officiel présente beaucoup de services sur une page dense. J’ai fait cette refonte à titre personnel, pour m’exercer sur un vrai cas et proposer une meilleure expérience web sur la page Gozem.",
        goals: [
          "Centrer l’accueil sur l’usage : commander un trajet ou devenir conducteur",
          "Regrouper les services par public",
          "Garder le vert comme repère de la marque",
        ],
        results: [
          {
            title: "Une promesse claire",
            text: "Un titre court et une phrase qui dit ce que fait l’application, dès l’arrivée sur la page.",
          },
          {
            title: "Deux parcours distincts",
            text: "Un bouton pour les passagers, un autre pour les conducteurs : chacun sait où cliquer.",
          },
          {
            title: "Un aperçu du service",
            text: "Le téléphone et son trajet montrent l’application avant même de la télécharger.",
          },
        ],
      },
      en: {
        facts: [
          { label: "Type", value: "Personal, unofficial redesign" },
          { label: "My role", value: "Design and front-end build" },
          { label: "Tools", value: "HTML, CSS, JavaScript, Tailwind CSS", tools: gozemTools },
          { label: "Year", value: "2025" },
        ],
        context:
          "Gozem is a ride-hailing, delivery and payment app available in Benin. Its official website presents many services on a dense page. I made this redesign on my own initiative, to practise on a real case and offer a better web experience for the Gozem page.",
        goals: [
          "Focus the homepage on usage: book a ride or become a driver",
          "Group the services by audience",
          "Keep green as the brand’s main cue",
        ],
        results: [
          {
            title: "A clear proposition",
            text: "A short headline and one sentence explaining what the app does, as soon as the page opens.",
          },
          {
            title: "Two separate journeys",
            text: "One button for passengers, another for drivers: everyone knows where to click.",
          },
          {
            title: "A preview of the service",
            text: "The phone and its route show the app before visitors even download it.",
          },
        ],
      },
    },
  },
  baobab: {
    followUp: {
      href: "/projets/baobab-app",
      image: {
        src: "/images/baobab-app/connexion.webp",
        width: 1315,
        height: 1197,
        alt: {
          fr: "Maquettes des écrans de connexion et d’inscription de l’application Baobab",
          en: "Mockups of the Baobab app sign-in and sign-up screens",
        },
      },
      title: { fr: "Et ensuite : l’application mobile", en: "Next: the mobile app" },
      text: {
        fr: "L’univers Baobab continue sur mobile : choisir ses histoires, lire et télécharger ses BD. La conception est en cours.",
        en: "The Baobab universe continues on mobile: choosing stories, reading and downloading comics. The design is in progress.",
      },
    },
    copy: {
      fr: {
        facts: [
          { label: "Type", value: "Projet personnel" },
          { label: "Mon rôle", value: "De la maquette à la réalisation" },
          { label: "Outils", value: "Figma, Next.js, PostgreSQL, Tailwind CSS", tools: baobabTools },
          { label: "Images", value: "Avatars et illustrations créés avec ChatGPT" },
          { label: "Année", value: "2026 · phase finale en cours" },
        ],
        context:
          "Baobab est mon propre projet : des bandes dessinées pour les enfants comme pour les adultes, et des BD personnalisées dont le lecteur devient le héros. Je l’ai conçu seul, de la maquette sur Figma jusqu’au site. Le site est dans sa phase finale, et l’application mobile est en cours de conception.",
        goals: [
          "Présenter l’univers illustré et les BD disponibles",
          "Offrir aux parents un parcours qui leur est dédié",
          "Rendre la commande d’une BD personnalisée facile à trouver",
        ],
        results: [
          {
            title: "Un site en ligne",
            text: "Le site est visible sur baobab-bd.vercel.app et s’adapte au téléphone, à la tablette et à l’ordinateur.",
          },
          {
            title: "La BD personnalisée à portée de clic",
            text: "Dès l’accueil, un bouton dédié mène à la commande d’une BD dont on devient le héros.",
          },
          {
            title: "Un parcours pour les parents",
            text: "Une partie du site s’adresse directement aux parents, pour les aider à choisir une BD pour leur enfant.",
          },
        ],
      },
      en: {
        facts: [
          { label: "Type", value: "Personal project" },
          { label: "My role", value: "From mockup to build" },
          { label: "Tools", value: "Figma, Next.js, PostgreSQL, Tailwind CSS", tools: baobabTools },
          { label: "Images", value: "Avatars and illustrations made with ChatGPT" },
          { label: "Year", value: "2026 · final phase in progress" },
        ],
        context:
          "Baobab is my own project: comics for children and adults alike, and personalised comics in which the reader becomes the hero. I designed it on my own, from the Figma mockup to the website. The website is in its final phase, and the mobile app is being designed.",
        goals: [
          "Present the illustrated universe and the available comics",
          "Give parents a journey of their own",
          "Make ordering a personalised comic easy to find",
        ],
        results: [
          {
            title: "A live website",
            text: "The website is live on baobab-bd.vercel.app and adapts to phones, tablets and computers.",
          },
          {
            title: "The personalised comic one click away",
            text: "From the homepage, a dedicated button leads to ordering a comic in which you become the hero.",
          },
          {
            title: "A journey for parents",
            text: "One part of the website speaks directly to parents, to help them choose a comic for their child.",
          },
        ],
      },
    },
  },
};
