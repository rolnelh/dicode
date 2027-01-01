// Les informations générales du site : nom, adresse, e-mail, réseaux sociaux, lien de prise de rendez-vous.
// Pour changer un lien partout sur le site, changez-le ici.
export const site = {
  name: "Dicode",
  person: "Dieudonné Houndagnon",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://dicodee.vercel.app").replace(/\/$/, ""),
  email: "houndagnondieudonne4@gmail.com",
  github: "https://github.com/rolnelh",
  linkedin: "https://www.linkedin.com/in/dieudonn%C3%A9-houndagnon-093387250",
  booking: "https://calendar.app.google/XwfDAm67pz7uL7pV8",
  behance: "https://www.behance.net/dieudonhoundag",
  dribbble: "https://dribbble.com/dieudonnedev",
  substack: null as string | null,
  whatsapp: "https://wa.me/2290199526511",
  // La présentation courte du site (utilisée en tête de /llms.txt, pour les assistants IA)
  description:
    "Dieudonné Houndagnon, développeur web basé à Cotonou (Bénin). Création de sites sur mesure, refonte, et reprise de projets créés avec l’IA, avec React, Next.js et TypeScript, au Bénin et à distance.",
};
