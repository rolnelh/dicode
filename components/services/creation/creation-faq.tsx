// Page Création, section 7 : les questions fréquentes.
// Une carte de contact noire à gauche, les questions à droite.
// Chaque question est un <details> : il s'ouvre et se ferme sans JavaScript. La première est ouverte.
// Styles : app/styles/service-page.css (classes .spg-faq…)
import { ArrowUpRight, MessagesSquare } from "lucide-react";
import type { ServicePage } from "@/lib/service-pages";
import { site } from "@/lib/site";

export function CreationFaq({ faq }: { faq: ServicePage["faq"] }) {
  return (
    <section className="spg-block spg-faq-block wrap" aria-labelledby="spg-faq">
      <div className="spg-faq-head">
        <h2 id="spg-faq">Questions fréquentes</h2>
        <p>Les réponses aux questions qu’on me pose le plus souvent avant de lancer un site.</p>
      </div>

      <div className="spg-faq-layout">
        <aside className="spg-faq-card">
          <span className="spg-faq-card-icon" aria-hidden="true">
            <MessagesSquare size={30} strokeWidth={1.6} />
          </span>
          <h3>Votre question n’est pas dans la liste ?</h3>
          <p>Écrivez-moi directement : je vous réponds en général dans la journée.</p>
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="spg-faq-card-btn">
            Écrire sur WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </aside>

        <div className="spg-faq">
          {faq.map((item, i) => (
            <details key={item.q} open={i === 0}>
              <summary>
                <h3>{item.q}</h3>
                {/* Le signe + / − dessiné en CSS */}
                <span className="spg-faq-sign" aria-hidden="true" />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
