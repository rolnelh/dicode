// Page Création, section 4 : les étapes de la création du site.
// Les étapes sont posées en zigzag et reliées par des flèches en pointillés.
// Styles : app/styles/service-page.css (classes .spg-flow…)
import { Code2, PenTool, PhoneCall, Rocket } from "lucide-react";
import type { ServicePage } from "@/lib/service-pages";

// L'icône de chaque étape, dans l'ordre : appel, maquette, code, lancement.
const ICONS = [PhoneCall, PenTool, Code2, Rocket];

export function CreationSteps({ steps }: { steps: ServicePage["steps"] }) {
  return (
    <section className="spg-block spg-flow-block wrap" aria-labelledby="spg-etapes">
      <span className="spg-flow-tag">Ma méthode</span>
      <div className="spg-flow-head">
        <h2 id="spg-etapes">Comment se passe la création de votre site</h2>
        <p>Quatre étapes, du premier appel à la mise en ligne. Vous savez toujours où en est votre projet.</p>
      </div>

      <ol className="spg-flow">
        {steps.map((step, i) => {
          const Icon = ICONS[i] ?? Rocket;
          const isLast = i === steps.length - 1;
          // La première et la quatrième étape sont en vert citron
          const isLime = i === 0 || i === 3;

          return (
            <li key={step.title} className={isLime ? "is-lime" : undefined}>
              <span className="spg-flow-pill" aria-hidden="true">
                {step.tag}
              </span>
              <div className="spg-flow-body">
                <h3>
                  <span className="spg-flow-icon" aria-hidden="true">
                    <Icon size={19} strokeWidth={1.7} />
                  </span>
                  <span>
                    {i + 1} {step.title}
                  </span>
                </h3>
                <p>{step.text}</p>
              </div>
              {/* La flèche vers l'étape suivante (pas après la dernière) */}
              {!isLast && <span className="spg-flow-link" aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
