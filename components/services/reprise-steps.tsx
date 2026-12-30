// Section 3 de la page Reprise : les 5 étapes d'intervention.
// Au centre, une carte noire empilée = le projet terminé (étape 05, mise en ligne) avec une
// barre d'avancement à 100 %. Autour, les étapes 01 à 04 : numéro, titre, une phrase, le livrable. Styles : app/styles/reprise-page.css (.rp-steps…)
import { Check } from "lucide-react";
import { Logo } from "@/components/ui/logo";

const steps = [
  {
    title: "Audit technique & UX",
    text: "J’analyse le code et les parcours pour savoir ce qui bloque et ce qu’on garde.",
    deliverable: "Rapport d’audit + devis fixe",
  },
  {
    title: "Design & responsive",
    text: "J’efface l’effet « template IA » et je soigne l’affichage sur tous les écrans.",
    deliverable: "Interface soignée et fluide",
  },
  {
    title: "Bugs & stabilisation",
    text: "Je corrige les erreurs et je nettoie le code pour que tout fonctionne.",
    deliverable: "Code propre, zéro erreur console",
  },
  {
    title: "API & logique métier",
    text: "Je branche base de données, authentification, paiements et e-mails.",
    deliverable: "Fonctionnalités complètes et sécurisées",
  },
  {
    title: "QA, SEO & mise en ligne",
    text: "Tests multi-écrans, vitesse, SEO, domaine et SSL, puis lancement.",
    deliverable: "Site en ligne, prêt pour vos clients",
  },
];

const num = (i: number) => String(i + 1).padStart(2, "0");

export function RepriseSteps() {
  const last = steps[steps.length - 1];
  return (
    <section className="rp-steps wrap" id="rp-etapes" aria-labelledby="rp-etapes-title">
      <div className="rp-steps-head">
        <h2 id="rp-etapes-title">Comment je reprends votre projet de A à Z</h2>
        <p>Une méthode structurée pour assainir la base existante et livrer un produit prêt pour la production.</p>
      </div>

      <ol className="rp-steps-grid">
        {steps.slice(0, 4).map((step, i) => (
          <li key={step.title} className={`rp-step is-${i + 1}`}>
            <span className="rp-step-n" aria-hidden="true">
              {num(i)}
              <small>/05</small>
            </span>
            <h3>
              <span className="sr-only">Étape {num(i)} : </span>
              {step.title}
            </h3>
            <p>{step.text}</p>
            <span className="rp-step-deliv">
              <Check size={13} strokeWidth={2.6} aria-hidden="true" /> {step.deliverable}
            </span>
          </li>
        ))}

        {/* Au centre : le projet terminé (étape 05) */}
        <li className="rp-step-center">
          <div className="rp-stack" aria-hidden="true">
            <span className="rp-stack-layer is-back" />
            <span className="rp-stack-layer is-mid" />
            <div className="rp-stack-card">
              <div className="rp-stack-row">
                <span className="rp-stack-logo">
                  <Logo variant="mark" strokeWidth={14} />
                </span>
                <span className="rp-stack-live">
                  <Check size={12} strokeWidth={3} /> En ligne
                </span>
              </div>
              <span className="rp-stack-label">Votre projet</span>
              <strong>Prêt pour la production</strong>
            </div>
          </div>

          <p className="rp-progress-label">
            Avancement du projet : <b>100&nbsp;%</b>
          </p>
          <span className="rp-progress" aria-hidden="true">
            {Array.from({ length: 36 }, (_, i) => (
              <span key={i} />
            ))}
          </span>

          <div className="rp-step-final">
            <h3>
              <span className="rp-step-num">05</span> {last.title}
            </h3>
            <p>{last.text}</p>
          </div>
        </li>
      </ol>
    </section>
  );
}
