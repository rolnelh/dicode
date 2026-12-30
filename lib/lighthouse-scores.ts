// Les scores Lighthouse (outil de Google) de la page « Création de site web ».
// Vraies mesures, faites le 29 décembre 2026 avec Lighthouse 12, sur la version de production
// du site. Mobile : médiane de 3 passages. À refaire de temps en temps après de gros changements.
export type Form = "mobile" | "desktop";

type Score = { id: string; label: string; text: string; score: number };

const texts = {
  performance: { label: "Performance", text: "La page s’affiche vite, même sur une connexion mobile." },
  accessibility: {
    label: "Accessibilité",
    text: "Lisible et utilisable par tous, au clavier comme au doigt.",
  },
  "best-practices": { label: "Bonnes pratiques", text: "Code propre, connexion sécurisée, aucune erreur." },
  seo: { label: "Référencement", text: "Tout est prêt pour que Google comprenne la page." },
};

const make = (scores: Record<keyof typeof texts, number>): Score[] =>
  (Object.keys(texts) as (keyof typeof texts)[]).map((id) => ({ id, ...texts[id], score: scores[id] }));

export const lighthouse = {
  results: {
    mobile: make({ performance: 94, accessibility: 100, "best-practices": 100, seo: 100 }),
    desktop: make({ performance: 100, accessibility: 100, "best-practices": 100, seo: 100 }),
  } satisfies Record<Form, Score[]>,
  note: "Mesuré avec Lighthouse sur cette page, en décembre 2026. Les scores peuvent varier légèrement d’un test à l’autre.",
};
