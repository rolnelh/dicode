// Les pages de service : une page par service, pensée pour les recherches Google
// (« création site web Cotonou », « développeur web freelance Bénin »…).
// Chaque page : un titre, une intro, ce qui est inclus, la méthode, des projets, une FAQ.
// Affichées par app/services/[slug]/page.tsx. Les styles sont dans app/styles/service-page.css

export type ServicePage = {
  slug: string;
  /** Titre et description affichés dans Google */
  seoTitle: string;
  seoDescription: string;
  /** L'image de partage (LinkedIn, WhatsApp, X), dans public/og, 1200 × 630 */
  ogImage: { url: string; alt: string };
  /** Petite ligne au-dessus du titre */
  eyebrow: string;
  title: string;
  /** Mots du titre surlignés en vert citron */
  highlights: string[];
  /** La question en gras sous l'auteur */
  lead: string;
  /** Le texte d'introduction ; **mot** = en gras */
  intro: string;
  /** Les chiffres sous le hero */
  /** flags : drapeaux affichés à la place du texte (codes de components/ui/flags.tsx) */
  stats: { value: string; label: string; flags?: ("bj" | "ch" | "fr" | "my")[] }[];
  /** Ce qui est inclus ; icon = nom d'une icône de components/services/service-page.tsx */
  /** title = le mot en noir, sub = la suite en gris (deux mots courts) */
  included: {
    icon: "palette" | "phone" | "search" | "gauge" | "message" | "support";
    title: string;
    sub: string;
  }[];
  /** Les étapes ; tag = le mot écrit dans la pastille verticale de la carte */
  steps: { tag: string; title: string; text: string }[];
  /** Les projets à montrer (slugs de lib/content.ts) */
  projects: string[];
  faq: { q: string; a: string }[];
  /** La mise en page : "creation" (par défaut) ou "reprise" (page Reprise de site IA) */
  layout?: "creation" | "reprise";
  /** Page en cours de construction : cachée de Google (noindex) et absente du sitemap */
  draft?: boolean;
};

export const servicePages: ServicePage[] = [
  {
    slug: "creation-site-web",
    seoTitle: "Création de site web à Cotonou",
    seoDescription:
      "Création de site web à Cotonou par un développeur web : site vitrine, landing page ou interface SaaS, rapide, adapté au mobile et bien référencé sur Google.",
    ogImage: {
      url: "/og/creation-site-web.png",
      alt: "Des sites web à l’image de votre activité : création de site web à Cotonou par Dieudonné Houndagnon",
    },
    eyebrow: "Création de sites web sur mesure à Cotonou, Bénin",
    title: "Création de sites web professionnels sur mesure à Cotonou, Bénin",
    highlights: ["Création", "sites web"],
    lead: "Votre site est souvent le premier contact avec un client : en quelques secondes, il doit rassurer et donner envie de vous écrire.",
    intro:
      "Je m’appelle Dieudonné et je développe des sites depuis Cotonou, pour des clients au Bénin, en Suisse, en France ou en Malaisie. Ma méthode est simple : **comprendre votre métier avant de dessiner la moindre page**, puis construire un site rapide, lisible sur téléphone et préparé pour Google. Vous échangez directement avec moi, sans intermédiaire, et vous suivez chaque étape **par WhatsApp ou en appel vidéo**.",
    stats: [
      { value: "+30 clients", label: "accompagnés" },
      { value: "+3 ans", label: "d’expérience" },
      {
        value: "Collaborations & Freelance",
        label: "Bénin, Suisse, France, Malaisie",
        flags: ["bj", "ch", "fr", "my"],
      },
    ],
    included: [
      { icon: "palette", title: "Design", sub: "sur mesure" },
      { icon: "phone", title: "Mobile", sub: "en priorité" },
      { icon: "search", title: "Visible", sub: "sur Google" },
      { icon: "gauge", title: "Chargement", sub: "rapide" },
      { icon: "message", title: "Contact", sub: "en un clic" },
      { icon: "support", title: "Suivi", sub: "après lancement" },
    ],
    steps: [
      {
        tag: "Échange",
        title: "On clarifie votre besoin",
        text: "Un premier appel pour comprendre votre activité, vos clients et l’objectif du site. Vous recevez ensuite un devis détaillé.",
      },
      {
        tag: "Maquette",
        title: "Je conçois la maquette",
        text: "L’arborescence, puis le design des pages principales. Vous donnez votre avis et on ajuste ensemble.",
      },
      {
        tag: "Développement",
        title: "Je développe le site",
        text: "Je construis le site page par page, puis je le teste sur mobile, tablette et ordinateur.",
      },
      {
        tag: "Lancement",
        title: "On met en ligne",
        text: "Vérifications finales, mise en ligne, inscription sur Google Search Console, et je vous montre comment le faire vivre.",
      },
    ],
    projects: ["baobab", "fiacre-studio", "lexpo", "mefolio"],
    faq: [
      {
        q: "Combien coûte la création d’un site web au Bénin ?",
        a: "Le prix dépend du nombre de pages, des fonctionnalités (formulaire, prise de rendez-vous, espace client…) et des contenus à préparer. Après un premier échange gratuit, je vous envoie un devis détaillé, sans surprise.",
      },
      {
        q: "Combien de temps faut-il pour créer un site ?",
        a: "Cela dépend surtout du nombre de pages et de la rapidité de validation des maquettes et des contenus. On fixe ensemble un calendrier clair dès le départ, avec une date de mise en ligne.",
      },
      {
        q: "Est-ce que mon site sera visible sur Google ?",
        a: "Oui. Chaque site est livré avec les bases du référencement : des pages bien structurées, des titres et descriptions travaillés, un sitemap, des données structurées et un site rapide. Je vous inscris aussi sur Google Search Console pour suivre vos visites.",
      },
      {
        q: "Je n’ai pas encore de textes ni de photos, est-ce un problème ?",
        a: "Non. Je vous aide à organiser vos contenus, je vous propose une structure de page et je peux rédiger une première version des textes avec vous.",
      },
      {
        q: "Travaillez-vous uniquement à Cotonou ?",
        a: "Non. Je suis basé à Cotonou et je peux vous rencontrer sur place, mais je travaille aussi à distance, partout dans le monde : j’ai déjà accompagné des clients au Bénin, en Suisse, en France et en Malaisie, par appel vidéo et WhatsApp.",
      },
      {
        q: "Pourrai-je modifier mon site moi-même ?",
        a: "Oui, selon votre besoin. On en parle dès le début pour choisir la solution adaptée, et je reste disponible pour les mises à jour après la mise en ligne.",
      },
    ],
  },
  {
    slug: "reprise-site-ia",
    layout: "reprise",
    seoTitle: "Reprise de site créé avec l’IA",
    seoDescription:
      "Votre projet créé avec l’IA (Lovable, Bolt, v0, Cursor) bloque ? Audit du code, correction des bugs, design soigné, connexion des API et mise en ligne.",
    ogImage: {
      url: "/og/reprise-site-ia.png",
      alt: "Je transforme votre site généré par l’IA en un site web fiable et prêt pour vos clients : Dieudonné Houndagnon",
    },
    eyebrow: "Reprise et finalisation de sites créés avec l’IA",
    title: "Je transforme votre site généré par l’IA en un site web fiable et prêt pour vos clients.",
    highlights: [],
    lead: "Audit du code, correction de bugs, design sur mesure et connexion de vos API : je reprends votre prototype (Lovable, Bolt, v0, Cursor) là où il bloque, sans tout recommencer, jusqu’à sa mise en ligne.",
    intro: "",
    stats: [],
    included: [],
    steps: [],
    projects: [],
    faq: [],
  },
];

export const getServicePage = (slug: string) => servicePages.find((p) => p.slug === slug);
