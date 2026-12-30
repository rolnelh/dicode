// La page « Création de site web » (/services/creation-site-web).
// Ce fichier ne fait qu'assembler les sections, dans l'ordre de la page.
// Chaque section a son propre fichier dans components/services/creation/.
// Les textes sont dans lib/service-pages.ts ; les styles dans app/styles/service-page.css.
// Tout est rendu côté serveur : Google lit le texte en entier.
import type { ServicePage } from "@/lib/service-pages";
import { CreationHero } from "@/components/services/creation/creation-hero";
import { CreationStats } from "@/components/services/creation/creation-stats";
import { CreationIncluded } from "@/components/services/creation/creation-included";
import { CreationSteps } from "@/components/services/creation/creation-steps";
import { CreationProjects } from "@/components/services/creation/creation-projects";
import { LighthouseScores } from "@/components/services/lighthouse-scores";
import { CreationFaq } from "@/components/services/creation/creation-faq";
import { CreationFinal } from "@/components/services/creation/creation-final";

export function ServicePageView({ page }: { page: ServicePage }) {
  return (
    <article className="spg">
      <CreationHero eyebrow={page.eyebrow} lead={page.lead} />
      <CreationStats stats={page.stats} />
      <CreationIncluded items={page.included} />
      <CreationSteps steps={page.steps} />
      <CreationProjects slugs={page.projects} />
      <LighthouseScores />
      <CreationFaq faq={page.faq} />
      <CreationFinal />
    </article>
  );
}
