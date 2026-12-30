// La page « Reprise de site IA » (/services/reprise-site-ia).
// Contenu : lib/service-pages.ts ; styles : app/styles/reprise-page.css
import type { ServicePage } from "@/lib/service-pages";
import { RepriseHero } from "@/components/services/reprise-hero";
import { RepriseSymptoms } from "@/components/services/reprise-symptoms";
import { RepriseSteps } from "@/components/services/reprise-steps";
import { RepriseTools } from "@/components/services/reprise-tools";

export function ReprisePageView({ page }: { page: ServicePage }) {
  return (
    <article className="rp">
      <RepriseHero page={page} />
      <RepriseSymptoms />
      <RepriseSteps />
      <RepriseTools />
    </article>
  );
}
