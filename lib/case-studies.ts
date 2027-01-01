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
  results: {
    title: string;
    text: string;
    image?: { src: string; width: number; height: number; alt: string };
  }[];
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
const mefolioTools: Tool[] = [
  { name: "Laravel", icon: "laravel" },
  { name: "MySQL", icon: "mysql" },
  { name: "Tailwind CSS", icon: "tailwindcss" },
];
const lexpoTools: Tool[] = [
  { name: "React", icon: "react" },
  { name: "Tailwind CSS", icon: "tailwindcss" },
  { name: "Laravel", icon: "laravel" },
  { name: "MySQL", icon: "mysql" },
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
  /** Un récit en chapitres, à la place du carrousel des étapes : chaque chapitre a une capture et un texte */
  chapters?: { image: CaseImage; title: Record<Language, string>; text: Record<Language, string> }[];
  /** Le parcours de l'utilisateur en étapes courtes, chacune avec une icône (nom d'icône lucide) */
  journey?: {
    icon: "user" | "upload" | "target" | "briefcase";
    title: Record<Language, string>;
    text: Record<Language, string>;
  }[];
  /** La vraie capture du parcours : elle remplace les étapes dessinées */
  journeyImage?: CaseImage;
  /** Une mosaïque de captures : la première prend deux colonnes */
  tour?: (CaseImage & { caption: Record<Language, string>; wide?: boolean })[];
  /** Deux côtés du même projet (par exemple l'artisan et le visiteur) : chaque côté a un titre,
   * trois points courts et une ou deux captures. Les côtés s'affichent en miroir. */
  sides?: {
    eyebrow: Record<Language, string>;
    title: Record<Language, string>;
    points: { title: Record<Language, string>; text: Record<Language, string> }[];
    images: CaseImage[];
  }[];
  /** La présentation des maquettes mobiles : une phrase forte, deux points clés, les écrans côte à côte
   * et une ligne de conclusion. Tous les textes existent en français et en anglais. */
  showcase?: {
    href: string;
    eyebrow: Record<Language, string>;
    statement: Record<Language, string>;
    features: { title: Record<Language, string>; text: Record<Language, string> }[];
    screens: (CaseImage & { caption: Record<Language, string> })[];
    highlight: { value: string; text: Record<Language, string> };
  };
  /** La suite du projet : une carte qui mène vers un autre projet lié (par exemple l'application mobile) */
  followUp?: {
    href: string;
    image: CaseImage;
    title: Record<Language, string>;
    text: Record<Language, string>;
  };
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
        caption: {
          fr: "L’accueil en carrousel : trajet, livraison et paiement",
          en: "The homepage carousel: rides, delivery and payment",
        },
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
    chapters: [
      {
        image: {
          src: "/images/baobab/univers.webp",
          width: 1600,
          height: 1151,
          alt: {
            fr: "Deux sections de l’accueil Baobab : quatre enfants réunis sous le titre « Le plus beau des pouvoirs ? Être ensemble. », puis l’espace parents « Aujourd’hui lecteur. Demain, héros de sa BD. »",
            en: "Two Baobab homepage sections: four children under the headline “The greatest power? Being together.”, then the parents’ area “A reader today. The hero of their comic tomorrow.”",
          },
        },
        title: { fr: "Entrer dans l’univers", en: "Stepping into the universe" },
        text: {
          fr: "L’accueil raconte une histoire avant de présenter un catalogue : Léo, Mia, Nolan et Élia, quatre amis et un vieux baobab sur la colline. Plus bas, un espace parle aux parents : « Aujourd’hui lecteur. Demain, héros de sa BD. »",
          en: "The homepage tells a story before showing a catalogue: Léo, Mia, Nolan and Élia, four friends and an old baobab on the hill. Further down, a space speaks to parents: “A reader today. The hero of their comic tomorrow.”",
        },
      },
      {
        image: {
          src: "/images/baobab/catalogue.webp",
          width: 1600,
          height: 1052,
          alt: {
            fr: "Catalogue Baobab « À chaque lecteur, son aventure. » : filtres par lecteur et par genre, puis trois BD avec leur couverture",
            en: "Baobab catalogue “To every reader, their adventure.”: filters by reader and genre, then three comics with their covers",
          },
        },
        title: { fr: "Choisir son aventure", en: "Choosing an adventure" },
        text: {
          fr: "Le catalogue se filtre deux fois : par lecteur (enfants, ados, adultes) et par genre (fantastique, amitié, romance, humour). Chaque BD montre sa couverture, son tome et une phrase d’accroche.",
          en: "The catalogue can be filtered twice: by reader (children, teens, adults) and by genre (fantasy, friendship, romance, humour). Each comic shows its cover, its volume and a one-line hook.",
        },
      },
      {
        image: {
          src: "/images/baobab/coin-lecture.webp",
          width: 1600,
          height: 1000,
          alt: {
            fr: "Le coin lecture de la BD « Les Gardiens du Baobab » : résumé à gauche, couverture et fiche des héros à droite",
            en: "The reading corner for the comic “Les Gardiens du Baobab”: summary on the left, cover and character sheet on the right",
          },
        },
        title: { fr: "Feuilleter avant de commander", en: "Browsing before ordering" },
        text: {
          fr: "Le coin lecture ouvre une BD en grand : le résumé, la couverture, la fiche des héros et les planches en carrousel. Le bouton « Commander cette BD » reste à portée de main.",
          en: "The reading corner opens a comic in full: the summary, the cover, the character sheet and the pages in a carousel. The “Order this comic” button stays within reach.",
        },
      },
      {
        image: {
          src: "/images/baobab/bd-personnalisee.webp",
          width: 1600,
          height: 1000,
          alt: {
            fr: "Fenêtre « Ma BD personnalisée » : prénom du personnage, lecteur, univers et précisions",
            en: "“My personalised comic” window: character’s first name, reader, universe and details",
          },
        },
        title: { fr: "Devenir le héros", en: "Becoming the hero" },
        text: {
          fr: "La BD personnalisée tient en quatre questions : le prénom du personnage, le lecteur, l’univers et les envies. Une note précise que le tarif reste à confirmer : la commande fait partie de la phase finale.",
          en: "The personalised comic comes down to four questions: the character’s first name, the reader, the universe and any wishes. A note says the price is still to be confirmed: ordering is part of the final phase.",
        },
      },
    ],
    showcase: {
      href: "/projets/baobab-app",
      eyebrow: { fr: "Application mobile · conception en cours", en: "Mobile app · design in progress" },
      statement: {
        fr: "L’univers Baobab, dans la poche.",
        en: "The Baobab universe, in your pocket.",
      },
      features: [
        {
          title: { fr: "Choisir son histoire", en: "Choosing a story" },
          text: {
            fr: "Des catégories illustrées, un seul bouton.",
            en: "Illustrated categories, a single button.",
          },
        },
        {
          title: { fr: "Lire sans réseau", en: "Reading offline" },
          text: {
            fr: "On télécharge la BD, on la retrouve hors connexion.",
            en: "Download the comic, find it offline.",
          },
        },
      ],
      screens: [
        {
          src: "/images/baobab-app/ecran-categories.webp",
          width: 880,
          height: 1788,
          alt: {
            fr: "Écran « Quelle histoire te fait envie ? » : six catégories illustrées, Aventure entourée d’orange",
            en: "“Which story do you fancy?” screen: six illustrated categories, Adventure circled in orange",
          },
          caption: { fr: "Le choix des catégories", en: "Choosing categories" },
        },
        {
          src: "/images/baobab-app/ecran-telechargement.webp",
          width: 860,
          height: 1788,
          alt: {
            fr: "Écran « Ma bibliothèque » avec un panneau « Téléchargement en cours » à 42 %",
            en: "“My library” screen with a “Download in progress” panel at 42%",
          },
          caption: { fr: "La bibliothèque et le téléchargement", en: "The library and the download" },
        },
        {
          src: "/images/baobab-app/ecran-bd-prete.webp",
          width: 876,
          height: 1788,
          alt: {
            fr: "Écran « Ta BD est prête ! » avec le bouton « Lire maintenant »",
            en: "“Your comic is ready!” screen with the “Read now” button",
          },
          caption: { fr: "La BD prête hors connexion", en: "The comic ready offline" },
        },
      ],
      highlight: {
        value: "PDF",
        text: {
          fr: "Chaque BD se télécharge en PDF, à lire sur tous les écrans.",
          en: "Every comic downloads as a PDF, to read on any screen.",
        },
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
          "Baobab BD est mon propre projet : une plateforme pour découvrir des bandes dessinées pour les enfants, les adultes et les parents, entièrement personnalisables. Je l’ai conçu seul, de la maquette sur Figma jusqu’au site. Le site est dans sa phase finale, et l’application mobile est en cours de conception.",
        goals: [
          "Présenter l’univers illustré et les BD disponibles",
          "Offrir aux parents un parcours qui leur est dédié",
          "Rendre la commande d’une BD personnalisée facile à trouver",
        ],
        results: [],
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
          "Baobab BD is my own project: a platform for discovering comics for children, adults and parents, fully customisable. I designed it on my own, from the Figma mockup to the website. The website is in its final phase, and the mobile app is being designed.",
        goals: [
          "Present the illustrated universe and the available comics",
          "Give parents a journey of their own",
          "Make ordering a personalised comic easy to find",
        ],
        results: [],
      },
    },
  },
  mefolio: {
    journeyImage: {
      src: "/images/mefolio/etapes.webp",
      width: 1600,
      height: 622,
      alt: {
        fr: "Section « Quatre étapes vers votre carrière créative » de Mefolio : créez votre profil, publiez vos projets, soyez repéré, décrochez des missions",
        en: "Mefolio “Four steps to your creative career” section: create your profile, publish your projects, get noticed, land missions",
      },
    },
    journey: [
      {
        icon: "user",
        title: { fr: "Créer son profil", en: "Create a profile" },
        text: {
          fr: "Spécialité, bio et portfolio en quelques minutes.",
          en: "Specialty, bio and portfolio in a few minutes.",
        },
      },
      {
        icon: "upload",
        title: { fr: "Publier ses projets", en: "Publish projects" },
        text: {
          fr: "Des likes et des commentaires de la communauté.",
          en: "Likes and comments from the community.",
        },
      },
      {
        icon: "target",
        title: { fr: "Se faire repérer", en: "Get noticed" },
        text: {
          fr: "Un classement et des challenges pour sortir du lot.",
          en: "Rankings and challenges to stand out.",
        },
      },
      {
        icon: "briefcase",
        title: { fr: "Décrocher des missions", en: "Land missions" },
        text: {
          fr: "Des missions freelance, payées avec les moyens locaux.",
          en: "Freelance missions, paid with local payment methods.",
        },
      },
    ],
    tour: [
      {
        src: "/images/mefolio/communaute.webp",
        width: 1350,
        height: 765,
        wide: true,
        alt: {
          fr: "Section « Prêt à booster votre visibilité ? » : des avatars de créatifs reliés par des lignes, avec des bulles « Nouveau projet publié » et « Mission : site vitrine »",
          en: "“Ready to boost your visibility?” section: creator avatars linked by lines, with “New project published” and “Mission: showcase website” bubbles",
        },
        caption: {
          fr: "La communauté, reliée par les projets et les missions",
          en: "The community, connected by projects and missions",
        },
      },
      {
        src: "/images/mefolio/connexion.webp",
        width: 1366,
        height: 765,
        alt: {
          fr: "Page de connexion Mefolio : « Bon retour » à droite, une illustration de créatifs autour d’un podium à gauche",
          en: "Mefolio sign-in page: “Welcome back” on the right, an illustration of creatives around a podium on the left",
        },
        caption: { fr: "La connexion", en: "Signing in" },
      },
      {
        src: "/images/mefolio/inscription.webp",
        width: 1366,
        height: 765,
        alt: {
          fr: "Page d’inscription Mefolio : « Créer votre compte », choix entre créatif et client, et une illustration de trophée",
          en: "Mefolio sign-up page: “Create your account”, a choice between creative and client, and a trophy illustration",
        },
        caption: { fr: "L’inscription, créatif ou client", en: "Signing up, as a creative or a client" },
      },
    ],
    copy: {
      fr: {
        facts: [
          { label: "Type", value: "Projet personnel" },
          { label: "Mon rôle", value: "Développement complet, de A à Z" },
          { label: "Outils", value: "Laravel, MySQL, Tailwind CSS", tools: mefolioTools },
          { label: "Année", value: "2024" },
        ],
        context:
          "Mefolio est mon projet de soutenance, commencé en 2024, et je ne l’ai pas lâché depuis. L’idée : donner aux créatifs africains un lieu pour montrer leur travail, trouver des missions et rejoindre une communauté.",
        goals: [
          "Mettre les talents africains et leurs projets au premier plan",
          "Relier les créatifs aux recruteurs grâce aux missions",
          "Faire vivre une communauté avec des challenges et un classement",
        ],
        results: [],
      },
      en: {
        facts: [
          { label: "Type", value: "Personal project" },
          { label: "My role", value: "End-to-end development" },
          { label: "Tools", value: "Laravel, MySQL, Tailwind CSS", tools: mefolioTools },
          { label: "Year", value: "2024" },
        ],
        context:
          "Mefolio is my final-year defence project, started in 2024, and I have kept working on it ever since. The idea: give African creatives a place to show their work, find missions and join a community.",
        goals: [
          "Put African talent and their projects first",
          "Connect creatives with recruiters through missions",
          "Keep a community alive with challenges and rankings",
        ],
        results: [],
      },
    },
  },
  lexpo: {
    sides: [
      {
        eyebrow: { fr: "Côté artisan", en: "For artisans" },
        title: {
          fr: "Exposer et tout gérer au même endroit",
          en: "Show your work and manage it all in one place",
        },
        points: [
          {
            title: { fr: "Sa vitrine en ligne", en: "An online showcase" },
            text: {
              fr: "Exposer ses créations en quelques clics.",
              en: "Show your creations in a few clicks.",
            },
          },
          {
            title: { fr: "Un tableau de bord centralisé", en: "A central dashboard" },
            text: {
              fr: "Les vues, les demandes de contact et les créations réunies.",
              en: "Views, contact requests and creations together.",
            },
          },
          {
            title: { fr: "Des formules adaptées", en: "Plans that fit" },
            text: {
              fr: "Une offre gratuite pour débuter, d’autres pour aller plus loin.",
              en: "A free plan to start, others to go further.",
            },
          },
        ],
        images: [
          {
            src: "/images/lexpo/dashboard.jpg",
            width: 1165,
            height: 747,
            alt: {
              fr: "Tableau de bord L’Expo : vues totales, demandes de contact et créations exposées",
              en: "L’Expo dashboard: total views, contact requests and creations on display",
            },
          },
          {
            src: "/images/lexpo/dashboard-plans.jpg",
            width: 1165,
            height: 1099,
            alt: {
              fr: "Les formules d’abonnement L’Expo dans le tableau de bord de l’artisan",
              en: "L’Expo subscription plans in the artisan dashboard",
            },
          },
        ],
      },
      {
        eyebrow: { fr: "Côté visiteur", en: "For visitors" },
        title: {
          fr: "Découvrir les œuvres et leurs auteurs",
          en: "Discover the work and the people behind it",
        },
        points: [
          {
            title: { fr: "Parcourir les œuvres", en: "Browse the work" },
            text: {
              fr: "Par catégorie, avec une recherche dès l’accueil.",
              en: "By category, with search right on the homepage.",
            },
          },
          {
            title: { fr: "Visiter un atelier", en: "Visit a workshop" },
            text: {
              fr: "Chaque artisan a sa vitrine, sa ville et sa spécialité.",
              en: "Each artisan has a showcase, a city and a craft.",
            },
          },
          {
            title: { fr: "Échanger avec l’artisan", en: "Talk to the artisan" },
            text: {
              fr: "Des commentaires, et une messagerie en cours de développement.",
              en: "Comments, with messaging on the way.",
            },
          },
        ],
        images: [
          {
            src: "/images/lexpo/explorer-mode-lin.jpg",
            width: 1165,
            height: 909,
            alt: {
              fr: "Page « Le meilleur du savoir-faire artisanal » : recherche, catégories et créations de la catégorie Mode & Lin",
              en: "“The best of artisan craft” page: search, categories and creations in the Fashion & Linen category",
            },
          },
          {
            src: "/images/lexpo/artisans.jpg",
            width: 1165,
            height: 747,
            alt: {
              fr: "Page « Découvrez nos Artisans » : recherche, filtres par métier et cartes d’artisans",
              en: "“Meet our artisans” page: search, craft filters and artisan cards",
            },
          },
        ],
      },
    ],
    copy: {
      fr: {
        facts: [
          { label: "Type", value: "Projet personnel" },
          { label: "Mon rôle", value: "De la maquette au code" },
          { label: "Outils", value: "React, Tailwind CSS, Laravel, MySQL", tools: lexpoTools },
        ],
        context:
          "Les artisans créent de belles œuvres, mais peu ont un lieu pour les montrer au public. L’Expo leur donne une vitrine en ligne et un tableau de bord pour tout gérer.",
        goals: [
          "Donner à chaque artisan sa vitrine en ligne",
          "Faire connaître leurs œuvres au public",
          "Permettre aux visiteurs d’échanger avec eux",
        ],
        results: [],
      },
      en: {
        facts: [
          { label: "Type", value: "Personal project" },
          { label: "My role", value: "From mockup to code" },
          { label: "Tools", value: "React, Tailwind CSS, Laravel, MySQL", tools: lexpoTools },
        ],
        context:
          "Artisans make beautiful work, but few have a place to show it to the public. L’Expo gives them an online showcase and a dashboard to manage everything.",
        goals: [
          "Give every artisan an online showcase",
          "Bring their work to the public",
          "Let visitors talk with them",
        ],
        results: [],
      },
    },
  },
};
