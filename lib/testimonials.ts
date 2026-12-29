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
  rating: number;
  source: "Google";
  date: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Jean-Claude Haymoz",
    initials: "JH",
    role: { fr: "Avis Google · décembre 2026", en: "Google review · December 2026" },
    text: "M. Dieudonné Houndagnon est intervenu avec succès et avec une très grande réactivité sur différents problèmes techniques liés à mon site internet. Je recommande chaleureusement ses compétences techniques et son grand sérieux professionnel. Je me réjouis de pouvoir faire appel à ses services prochainement.",
    lang: "fr",
    rating: 5,
    source: "Google",
    date: "2026-12",
  },
];
