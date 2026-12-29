// Les avis clients affichés sur l'accueil (components/sections/testimonials.tsx).
// Le texte est recopié tel quel, dans la langue du client : on ne traduit pas ses mots.
// initials : affichées dans le rond tant qu'on n'a pas de photo autorisée par le client.

export type Testimonial = {
  name: string;
  initials: string;
  /** Photo envoyée par le client, dans public/images/avis (facultatif) */
  photo?: string;
  role: { fr: string; en: string };
  text: string;
  /** Langue de l'avis original */
  lang: "fr" | "en";
  /** Note sur 5, seulement si le client l'a donnée (avis Google) */
  rating?: number;
  source: "Google" | "Client" | "LinkedIn";
  /** Le site réalisé pour ce client, affiché sous forme de lien */
  site?: { label: string; url: string };
  date: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Jean-Claude Haymoz",
    initials: "JH",
    role: { fr: "Suisse · Avis Google · décembre 2026", en: "Switzerland · Google review · December 2026" },
    text: "M. Dieudonné Houndagnon est intervenu avec succès et avec une très grande réactivité sur différents problèmes techniques liés à mon site internet. Je recommande chaleureusement ses compétences techniques et son grand sérieux professionnel. Je me réjouis de pouvoir faire appel à ses services prochainement.",
    lang: "fr",
    rating: 5,
    source: "Google",
    date: "2026-12",
  },
  {
    name: "Fiacre",
    initials: "FS",
    role: { fr: "Fiacre Studio · Studio de photographie", en: "Fiacre Studio · Photography studio" },
    text: "Je voulais un site pour mon studio de photographie, qui présente bien mes services et mon portfolio, et c’est exactement ce que Dieudonné m’a livré. Un très beau site, exactement ce que je voulais.",
    lang: "fr",
    source: "Client",
    site: { label: "fiacrestudio.vercel.app", url: "https://fiacrestudio.vercel.app/" },
    date: "2026-12",
  },
  {
    // Commentaire public sur LinkedIn, à propos d'une refonte faite à titre personnel (pas une commande de l'ANIP).
    name: "Anziz Adéyèmi Adehan",
    initials: "AA",
    role: {
      fr: "LinkedIn · sur ma refonte personnelle de la plateforme ANIP",
      en: "LinkedIn · on my personal redesign of the ANIP platform",
    },
    text: "Félicitations pour cette belle initiative. C’est rafraîchissant de voir un jeune développeur béninois s’emparer d’un sujet aussi important que l’expérience utilisateur des services publics numériques. Le travail est propre, les scores PageSpeed parlent d’eux-mêmes, et le choix de la bottom nav pour le mobile montre que tu penses utilisateur avant de penser technologie. C’est la bonne approche.",
    lang: "fr",
    source: "LinkedIn",
    date: "2026-04",
  },
];
