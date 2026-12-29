// Les pages de service : une page par service, pensée pour les recherches Google
// (« création site web Cotonou », « développeur web freelance Bénin »…).
// Chaque page : un titre, une intro, ce qui est inclus, la méthode, des projets, une FAQ.
// Affichées par app/services/[slug]/page.tsx. Les styles sont dans app/styles/service-page.css

export type ServicePage = {
  slug: string;
  /** Titre et description affichés dans Google */
  seoTitle: string;
  seoDescription: string;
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
  /** Pour qui est ce service */
  audience: { title: string; text: string }[];
  /** Ce qui est inclus ; icon = nom d'une icône de components/services/service-page.tsx */
  included: { icon: "palette" | "phone" | "search" | "gauge" | "message" | "support"; title: string; text: string }[];
  /** Les étapes */
  steps: { title: string; text: string }[];
  /** Les projets à montrer (slugs de lib/content.ts) */
  projects: string[];
  faq: { q: string; a: string }[];
};

export const servicePages: ServicePage[] = [
  {
    slug: "creation-site-web-cotonou",
    seoTitle: "Création de site web à Cotonou, Bénin · Développeur freelance",
    seoDescription:
      "Création de site web sur mesure à Cotonou : site vitrine, landing page ou interface SaaS, rapide, adapté au mobile et bien référencé sur Google. Devis gratuit.",
    eyebrow: "Création de site web · Cotonou, Bénin",
    title: "Création de sites web professionnels sur mesure à Cotonou, Bénin",
    highlights: ["Création", "sites web"],
    lead: "Votre site est souvent le premier contact avec un client : en quelques secondes, il doit rassurer et donner envie de vous écrire.",
    intro:
      "Je m’appelle Dieudonné et je développe des sites depuis Cotonou, pour des clients au Bénin, en Suisse, en France ou en Malaisie. Ma méthode est simple : **comprendre votre métier avant de dessiner la moindre page**, puis construire un site rapide, lisible sur téléphone et préparé pour Google. Vous échangez directement avec moi, sans intermédiaire, et vous suivez chaque étape **par WhatsApp ou en appel vidéo**.",
    stats: [
      { value: "+30 clients", label: "accompagnés" },
      { value: "+3 ans", label: "d’expérience" },
      { value: "Collaborations & Freelance", label: "Bénin, Suisse, France, Malaisie", flags: ["bj", "ch", "fr", "my"] },
    ],
    audience: [
      {
        title: "Vous lancez votre activité",
        text: "Vous avez besoin d’un site vitrine professionnel pour présenter vos services, rassurer vos futurs clients et être joignable facilement, par WhatsApp, téléphone ou formulaire.",
      },
      {
        title: "Vous lancez une offre ou un produit",
        text: "Une landing page dédiée, avec un message clair et un seul objectif : une inscription, une prise de rendez-vous ou une commande.",
      },
      {
        title: "Vous construisez une application",
        text: "Des interfaces SaaS sur mesure, en React et Next.js : tableau de bord, espace client, parcours d’inscription, connectés à votre API.",
      },
    ],
    included: [
      {
        icon: "palette",
        title: "Une identité qui vous ressemble",
        text: "Couleurs, typographie, ton des textes : la maquette part de votre marque et de vos clients, pas d’un thème acheté en ligne.",
      },
      {
        icon: "phone",
        title: "Pensé d’abord pour le téléphone",
        text: "Chaque page est conçue sur un petit écran avant d’être agrandie : menus, boutons et textes restent faciles à utiliser d’une seule main.",
      },
      {
        icon: "search",
        title: "Visible sur Google dès le lancement",
        text: "Titres, descriptions, sitemap et balisage sont prêts le jour de la mise en ligne, et je déclare votre site dans Google Search Console.",
      },
      {
        icon: "gauge",
        title: "Léger et rapide",
        text: "Images compressées et code écrit sur mesure : votre site s’ouvre vite, même sur une connexion mobile moyenne.",
      },
      {
        icon: "message",
        title: "Vos clients vous écrivent en un geste",
        text: "Un bouton WhatsApp toujours visible, un formulaire court ou un agenda en ligne : vous choisissez comment on vous contacte.",
      },
      {
        icon: "support",
        title: "Un suivi après la mise en ligne",
        text: "Hébergement, nom de domaine, petites mises à jour : je reste votre contact après le lancement pour faire évoluer le site.",
      },
    ],
    steps: [
      {
        title: "On clarifie votre besoin",
        text: "Un premier appel pour comprendre votre activité, vos clients et l’objectif du site. Vous recevez ensuite un devis détaillé.",
      },
      {
        title: "Je conçois la maquette",
        text: "L’arborescence, puis le design des pages principales. Vous donnez votre avis et on ajuste ensemble.",
      },
      {
        title: "Je développe le site",
        text: "Le site est construit avec Next.js et React, testé sur mobile, tablette et ordinateur.",
      },
      {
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
];

export const getServicePage = (slug: string) => servicePages.find((p) => p.slug === slug);
