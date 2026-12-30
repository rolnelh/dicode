// Les contenus en français du site : les services, les projets et les besoins du formulaire.
//
// Où modifier quoi :
// - « services » : les 4 cartes de la section Services de l'accueil ;
// - « projects » : tous les projets (cartes de l'accueil et pages /projets/…) ;
// - « needs » : la liste « Votre besoin » du formulaire de contact.
// La version anglaise de ces textes est dans lib/localized-content.ts.
import { lexpoGallery } from "./lexpo-gallery";

// Les 4 services, dans l'ordre d'affichage.
// title = le titre ; accent = le mot du titre mis en italique ; label = le texte du petit badge ;
// tags = les étiquettes, séparées par « · ».
export const services = [
  {
    title: "Création de sites web",
    text: "Un site sur mesure pour présenter votre activité, mettre en valeur votre offre et faciliter la prise de contact.",
    tags: "Site vitrine · Landing page · Interfaces SaaS sur mesure",
    accent: "sites web",
    label: "Sites web",
  },
  {
    title: "Refonte & expérience utilisateur",
    text: "Une interface plus claire, une navigation simplifiée et un affichage soigné sur ordinateur comme sur mobile.",
    tags: "Design · Responsive · Arborescence",
    accent: "Refonte",
    label: "Refonte",
  },
  {
    title: "Reprise & finalisation",
    text: "Je reprends votre site ou votre interface SaaS pour corriger les bugs, intégrer vos API et préparer la mise en ligne.",
    tags: "Corrections · Intégration · Déploiement",
    accent: "finalisation",
    label: "Reprise",
  },
  {
    title: "Optimisation SEO & performance",
    text: "Des pages bien structurées, rapides et lisibles par Google : balises, contenus, liens internes et vitesse de chargement pour être trouvé plus facilement.",
    tags: "SEO technique · Core Web Vitals · Performances",
    accent: "SEO",
    label: "SEO",
  },
];
// Une image de la galerie d'un projet (page /projets/…).
// Les champs « En » sont la version anglaise. sourceUrl : lien vers la page d'origine de la capture.
export type ProjectGalleryView = {
  image: string;
  fullImage?: string;
  imageAlt: string;
  imageAltEn: string;
  imageWidth: number;
  imageHeight: number;
  caption: string;
  captionEn: string;
  title?: string;
  titleEn?: string;
  sourceUrl?: string;
};

// Un projet. Seuls les champs avec « ? » sont facultatifs.
export type Project = {
  /** L'adresse de la page : /projets/<slug> */
  slug: string;
  /** "mobile" pour une application mobile (affichage différent) */
  platform?: "web" | "mobile";
  name: string;
  category: string;
  summary: string;
  description: string;
  image: string;
  /** Image affichée dans le carrousel de l'accueil (sinon on utilise "image"). */
  cover?: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  /** concept = maquette, screenshot = capture du site, presentation = image de présentation */
  kind: "concept" | "screenshot" | "presentation";
  tags: readonly string[];
  /** Le lien vers le site en ligne, ou null s'il n'y en a pas */
  url: string | null;
  /** Une précision affichée sur la page du projet (ex. « refonte personnelle ») */
  note?: string;
  /** Une deuxième image, affichée sous la première */
  secondaryImage?: {
    image: string;
    imageAlt: string;
    imageWidth: number;
    imageHeight: number;
  };
  gallery?: readonly ProjectGalleryView[];
  /** Une vidéo de présentation (fichier dans public/) */
  video?: {
    src: string;
    poster: string;
    width: number;
    height: number;
    caption: string;
    captionEn: string;
  };
};
// La liste des projets. L'ordre ici est l'ordre d'affichage.
export const projects: readonly Project[] = [
  {
    slug: "baobab",
    name: "Baobab",
    category: "Site vitrine · Bandes dessinées",
    summary: "Des bandes dessinées pour tous, et des histoires qui vous ressemblent.",
    description:
      "Baobab présente des bandes dessinées pour les enfants comme pour les adultes, avec la possibilité de commander une BD personnalisée dont on devient le héros. L’accueil met en avant l’univers illustré, les BD disponibles et un parcours dédié aux parents.",
    image: "/images/baobab-mockup.webp",
    cover: "/images/baobab-accueil.webp",
    imageAlt:
      "Page d’accueil Baobab : « Des bandes dessinées pour tous » et une famille qui lit une BD sur un canapé",
    imageWidth: 1672,
    imageHeight: 941,
    kind: "presentation",
    tags: ["Site vitrine", "UI design", "Responsive"],
    url: "https://baobab-bd.vercel.app/",
    gallery: [
      {
        image: "/images/baobab-accueil.webp",
        imageWidth: 1333,
        imageHeight: 899,
        imageAlt:
          "Capture de la page d’accueil Baobab : titre, illustration de la famille et bande « Des mondes à explorer »",
        imageAltEn:
          "Baobab home page screenshot: headline, family illustration and the “Worlds to explore” band",
        caption: "Page d’accueil · Titre, illustration et appels à l’action",
        captionEn: "Home page · Headline, illustration and calls to action",
      },
    ],
  },
  {
    slug: "dicode-portfolio",
    cover: "/images/dicode-macbook-presentation.png",
    name: "Dicode — Portfolio",
    category: "Portfolio personnel · Desktop & mobile",
    summary: "Mon savoir-faire, mes réalisations et mes idées réunis dans une expérience responsive.",
    description:
      "Ce portfolio présente mon travail de développeur, de la création de sites à leur refonte et leur finalisation. Il réunit des réalisations, un journal sur la qualité web et des parcours de contact, avec une interface française et anglaise adaptée à l’ordinateur et au mobile.",
    image: "/favicon.svg",
    imageAlt: "Portfolio Dicode sur ordinateur et mobile",
    imageWidth: 64,
    imageHeight: 64,
    kind: "presentation",
    tags: ["Next.js", "Tailwind CSS", "Responsive", "FR / EN"],
    url: "/",
  },
  {
    slug: "rynva",
    cover: "/images/rynva-dashboard.png",
    name: "Rynva",
    category: "Interface créative · Dashboard",
    summary: "Un espace central pour retrouver ses outils et ses projets créatifs.",
    description:
      "Le dashboard Rynva réunit l’accès aux outils image, vidéo, photo, design, audio et chat autour d’une recherche centrale. La présentation met en avant la hiérarchie du tableau de bord, les raccourcis et la continuité entre les projets récents.",
    image: "/images/rynva-dashboard-full.png",
    imageAlt:
      "Capture complète fournie du dashboard Rynva : menu déployé, outils créatifs et projets récents",
    imageWidth: 1920,
    imageHeight: 1688,
    kind: "screenshot",
    tags: ["Next.js", "Tailwind CSS", "Supabase"],
    url: "https://rynva.app/dashboard",
    note: "Capture du dashboard fournie pour cette présentation. L’accès au produit peut nécessiter une connexion.",
  },
  {
    slug: "mefolio",
    cover: "/images/mefolio-tablette.webp",
    name: "MeFolio",
    category: "Plateforme créative",
    summary: "Mettre les projets et le talent des créatifs au premier plan.",
    description:
      "Une plateforme qui présente les portfolios, les projets et les opportunités pour les créatifs. Une interface claire, une hiérarchie lisible et un parcours adapté aux petits écrans.",
    image: "/images/mefolio-dashboard.png",
    imageAlt: "Dashboard MeFolio : profil créatif, statistiques et liste des projets",
    imageWidth: 1366,
    imageHeight: 768,
    kind: "screenshot",
    tags: ["Laravel", "MySQL", "Tailwind CSS"],
    url: "https://mefolio-z6n9.onrender.com/",
  },
  {
    slug: "quebec-signature",
    name: "Déménagement Québec Signature",
    category: "Refonte UI/UX · Avant / après",
    summary: "Repenser un site de déménagement pour clarifier l’offre et la prise de contact.",
    description:
      "À partir du site Déménagement Québec Signature, j’ai repensé la hiérarchie de la page d’accueil, la navigation et la présentation des services.",
    image: "/images/quebec-signature-hero.png",
    imageAlt:
      "Proposition de refonte Déménagement Québec Signature : hero bleu et jaune avec illustrations de déménagement",
    imageWidth: 1513,
    imageHeight: 1040,
    kind: "presentation",
    tags: ["Direction visuelle", "Web design", "Site vitrine"],
    url: null,
    note: "Proposition de refonte présentée à partir des visuels fournis. Aucune commande client ni mise en production n’est revendiquée ; les équipements illustrés restent à confirmer.",
    gallery: [
      {
        image: "/images/quebec-signature-equipment.png",
        imageAlt: "Section de présentation des équipements et véhicules, visuels d’illustration",
        imageAltEn: "Equipment and vehicle section of the redesign proposal",
        caption: "Équipements et véhicules · Visuels d’illustration",
        captionEn: "Equipment and vehicles · Illustrative visuals",
        imageWidth: 1536,
        imageHeight: 1024,
      },
      {
        image: "/images/quebec-signature-footer.png",
        imageAlt: "Pied de page de la proposition Déménagement Québec Signature",
        imageAltEn: "Footer of the Déménagement Québec Signature redesign proposal",
        caption: "Pied de page · Navigation et contact",
        captionEn: "Footer · Navigation and contact",
        imageWidth: 1672,
        imageHeight: 940,
      },
    ],
  },
  {
    slug: "lexpo",
    cover: "/images/lexpo-hero.jpg",
    name: "L’Expo",
    category: "Galerie numérique · Artisans",
    summary: "Une vitrine numérique pour faire découvrir le savoir-faire des artisans.",
    description:
      "L’Expo présente les créations et les catalogues des artisans dans une galerie en ligne. Le projet met l’accent sur la découverte des talents, la présentation des produits et une première action claire pour créer sa vitrine.",
    image: "/images/lexpo-page.jpg",
    imageAlt: "Capture réelle de la page d’accueil L’Expo, galerie numérique des artisans",
    imageWidth: 1165,
    imageHeight: 5219,
    kind: "screenshot",
    tags: ["React JS", "Tailwind CSS", "Laravel API"],
    url: "https://lexpo-gallery.vercel.app/",
    note: "Captures réelles du site les 5 et 6 octobre 2026. Les chiffres et témoignages du site source ne sont pas des résultats vérifiés ici.",
    gallery: lexpoGallery,
    secondaryImage: {
      image: "/images/lexpo-page.jpg",
      imageAlt: "Sections de la page publique L’Expo",
      imageWidth: 1165,
      imageHeight: 5219,
    },
  },
  {
    slug: "gozem",
    name: "Gozem",
    category: "Refonte indépendante · Avant / après",
    summary: "Une refonte de l’accueil Gozem centrée sur les usages, les services et les parcours proposés.",
    description:
      "Cette étude met en regard le site officiel Gozem Bénin et ma refonte disponible sur GitHub Pages. Les captures présentent la hiérarchie de l’accueil, les services et les choix de navigation de chaque version.",
    image: "/images/gozem-sections-mosaic.png",
    imageAlt: "Mockup de présentation Gozem : accueil, services, pays, support et actualités",
    imageWidth: 1448,
    imageHeight: 1086,
    kind: "presentation",
    tags: ["UI/UX", "Refonte web", "Intégration"],
    url: "https://rolnelh.github.io/gozem-refonte/",
    note: "Refonte personnelle publiée sur GitHub Pages. Cette présentation ne revendique ni commande client ni affiliation officielle avec Gozem.",
  },
  {
    slug: "fiacre-studio",
    name: "Fiacre Studio",
    category: "Portfolio de photographe · Maquette & développement",
    summary:
      "Un site pour présenter le travail d’un photographe, ses séances et faciliter la prise de rendez-vous.",
    description:
      "Fiacre Studio est le portfolio d’un photographe de portraits, en studio comme en extérieur. J’ai conçu la maquette puis développé le site : un hero qui installe l’univers, une vidéo des coulisses, un portfolio rangé en dossiers, les services proposés, les occasions couvertes, les avis clients et un parcours de réservation avec choix de la date et de l’heure. Le contact reste accessible partout, avec un bouton de réservation et un numéro WhatsApp.",
    image: "/images/fiacre/carte.jpg",
    cover: "/images/fiacre/carte.jpg",
    imageAlt:
      "Page d’accueil Fiacre Studio sur un ordinateur portable : photographe derrière son trépied et titre « Studio photo pour vos portraits »",
    imageWidth: 848,
    imageHeight: 636,
    kind: "presentation",
    tags: ["Next.js", "Tailwind CSS", "UI/UX", "Responsive"],
    url: "https://fiacrestudio.vercel.app/",
    video: {
      src: "/images/fiacre/presentation.mp4",
      poster: "/images/fiacre/video-poster.jpg",
      width: 848,
      height: 848,
      caption: "Parcours complet du site, du hero à la prise de rendez-vous.",
      captionEn: "A full walkthrough of the website, from the hero to booking a session.",
    },
    gallery: [
      {
        image: "/images/fiacre/maquette-complete.jpg",
        imageWidth: 1080,
        imageHeight: 1080,
        title: "Toute la page d’accueil, de la maquette au site",
        titleEn: "The whole homepage, from mockup to website",
        imageAlt:
          "Maquette complète Fiacre Studio : hero, coulisses, portfolio, services, occasions, à propos, avis clients, contact et pied de page",
        imageAltEn:
          "Full Fiacre Studio mockup: hero, behind the scenes, portfolio, services, occasions, about, client reviews, contact and footer",
        caption: "Les sections s’enchaînent pour montrer le travail, les services puis inviter au contact.",
        captionEn: "Sections flow from the work to the services, then invite visitors to get in touch.",
      },
      {
        image: "/images/fiacre/reservation.jpg",
        imageWidth: 848,
        imageHeight: 636,
        title: "Réserver une séance en quelques clics",
        titleEn: "Booking a session in a few clicks",
        imageAlt:
          "Fenêtre « Prenez rendez-vous » de Fiacre Studio : calendrier de novembre et créneaux horaires",
        imageAltEn: "Fiacre Studio “Book an appointment” dialog: November calendar and time slots",
        caption: "Le visiteur choisit un jour et un horaire, puis laisse ses coordonnées.",
        captionEn: "Visitors pick a day and a time slot, then leave their details.",
      },
    ],
  },
  {
    slug: "baobab-app",
    platform: "mobile",
    name: "Baobab — Application",
    category: "Application mobile · Lecture de BD",
    summary: "L’univers Baobab dans la poche : choisir ses histoires, lire et télécharger ses BD.",
    description:
      "Les maquettes de l’application Baobab prolongent le site : connexion et création de compte, choix des catégories d’histoires, bibliothèque avec la progression de lecture, puis téléchargement des BD pour les lire sans connexion.",
    image: "/images/baobab-app/parcours.webp",
    imageAlt:
      "Maquettes de l’application Baobab : choix des catégories, bibliothèque, téléchargement en cours et BD prête à lire hors connexion",
    imageWidth: 1536,
    imageHeight: 1024,
    kind: "presentation",
    tags: ["UI mobile", "Parcours utilisateur", "Lecture hors ligne"],
    url: null,
    note: "Maquettes d’interface de l’application mobile Baobab.",
    gallery: [
      {
        image: "/images/baobab-app/connexion.webp",
        imageWidth: 1315,
        imageHeight: 1197,
        title: "Se connecter ou créer son compte",
        titleEn: "Sign in or create an account",
        imageAlt: "Maquettes Baobab des écrans de connexion et de création de compte",
        imageAltEn: "Baobab sign-in and account-creation screen mockups",
        caption: "Connexion et inscription : un ton chaleureux, des champs clairs et un accès sans compte.",
        captionEn: "Sign-in and sign-up: a warm tone, clear fields and access without an account.",
      },
    ],
  },
  {
    slug: "post",
    platform: "mobile",
    name: "Post",
    category: "Application mobile · Prototype en cours",
    summary: "Explorer la création et la planification de contenus dans un prototype mobile.",
    description:
      "Post explore la création et la planification de contenus pour les réseaux sociaux dans une interface mobile. Le prototype réunit un splashscreen, un onboarding en trois étapes et un accueil de démonstration. Les maquettes de création, de calendrier et de landing page prolongent cette direction visuelle.",
    image: "/images/post/onboarding.png",
    imageAlt:
      "Maquette de présentation Post : trois écrans d’onboarding pour créer, planifier et diffuser des contenus",
    imageWidth: 1536,
    imageHeight: 1024,
    kind: "presentation",
    tags: ["React Native", "Expo", "TypeScript", "NativeWind"],
    url: null,
    note: "Prototype mobile en cours. Les visuels sont des maquettes ; la création, le calendrier et la publication sur les réseaux ne sont pas encore fonctionnels.",
    gallery: [
      {
        image: "/images/post/splash.png",
        imageWidth: 1024,
        imageHeight: 1536,
        title: "Une entrée centrée sur la marque",
        titleEn: "A brand-focused welcome",
        imageAlt: "Maquette du splashscreen Post avec son logo bleu et son crayon sur fond lilas clair",
        imageAltEn: "Post splash-screen mockup with its blue logo and pencil on a light lilac background",
        caption: "Maquette du splashscreen : logo bleu, crayon et fond lilas clair.",
        captionEn: "Splash-screen mockup: blue logo, pencil and light lilac background.",
      },
      {
        image: "/images/post/creation-calendrier.png",
        imageWidth: 1536,
        imageHeight: 1024,
        title: "Créer et planifier : la direction envisagée",
        titleEn: "Creating and scheduling: the intended direction",
        imageAlt: "Maquettes Post de création de contenu et de calendrier avec des données de démonstration",
        imageAltEn: "Post content-creation and calendar mockups with demonstration data",
        caption: "Création et calendrier : maquettes statiques avec des données de démonstration.",
        captionEn: "Creation and calendar: static mockups with demonstration data.",
      },
      {
        image: "/images/post/landing-maquette.png",
        imageWidth: 941,
        imageHeight: 1672,
        title: "Présenter le concept sur le web",
        titleEn: "Introducing the concept on the web",
        imageAlt:
          "Maquette de landing page Post présentant le concept de création et de planification de contenus",
        imageAltEn: "Post landing-page mockup introducing the content-creation and scheduling concept",
        caption: "Landing page : maquette de présentation du concept, sans liste d’attente connectée.",
        captionEn: "Landing page: a concept presentation mockup, without a connected waitlist.",
      },
    ],
  },
];
// Les projets retirés de l'accueil. Leur page reste accessible avec son adresse,
// mais elle est cachée de Google (noindex), absente du sitemap et de llms.txt.
export const hiddenProjects = ["dicode-portfolio", "quebec-signature"];

// Les choix de la liste « Votre besoin » du formulaire de contact.
// Attention : ces valeurs sont aussi vérifiées par le serveur (app/api/contact/route.ts).
export const needs = [
  "Création de site web",
  "Refonte de site",
  "Interface SaaS",
  "Reprise & finalisation",
  "Autre projet",
];
