// Page Création, section 8 : l'appel final, avec le bouton de prise de rendez-vous.
// Styles : app/styles/service-page.css (classes .spg-final, .spg-btn…)
import { CalendarCheck } from "lucide-react";
import { site } from "@/lib/site";

export function CreationFinal() {
  return (
    <section className="spg-final wrap" aria-labelledby="spg-final">
      <div>
        <h2 id="spg-final">Parlons de votre futur site</h2>
        <p>Un premier appel gratuit pour comprendre votre projet et vous proposer la bonne solution.</p>
      </div>
      <a href={site.booking} target="_blank" rel="noopener noreferrer" className="spg-btn spg-btn-dark">
        <CalendarCheck size={17} aria-hidden="true" /> Réserver un appel
      </a>
    </section>
  );
}
