// Section 3 de la page Reprise : les 5 étapes d'intervention.
// Au centre, une carte noire empilée = le projet terminé (étape 05, mise en ligne) avec une
// barre d'avancement à 100 %. Autour, les étapes 01 à 04, chacune avec son livrable et un
// petit anneau d'avancement. Styles : app/styles/reprise-page.css (.rp-steps…)
import { ArrowUpRight, Check } from "lucide-react";
import { Logo } from "@/components/ui/logo";

const steps = [
  {
    title: "Audit technique & UX",
    text: "J’analyse votre dépôt GitHub, l’architecture du code généré et les parcours utilisateurs pour identifier ce qui bloque, ce qui est réutilisable et établir un plan d’action clair avant toute modification.",
    deliverable: "Compte-rendu d’audit + devis fixe sans surprise.",
  },
  {
    title: "Reprise du design & Responsive",
    text: "J’affine la hiérarchie visuelle, les espacements, les animations et l’ergonomie mobile pour supprimer l’effet « template IA » et donner à votre produit une image professionnelle qui inspire confiance.",
    deliverable: "Interface soignée, cohérente et fluide sur mobile, tablette et ordinateur.",
  },
  {
    title: "Correction des bugs & stabilisation",
    text: "Je nettoie le code mort, résous les erreurs TypeScript/React, sécurise la gestion des états et élimine les comportements imprévisibles pour que chaque bouton et chaque page fonctionnent à 100 %.",
    deliverable: "Code propre, maintenable et sans erreur console.",
  },
  {
    title: "Intégration des API & logique métier",
    text: "Je connecte votre interface à votre écosystème réel : base de données (Supabase, MySQL), authentification, paiements (Stripe), envoi d’emails ou API externes, avec une validation stricte des données.",
    deliverable: "Fonctionnalités complètes et sécurisées côté serveur.",
  },
  {
    title: "QA, SEO technique & mise en ligne",
    text: "Avant le lancement, je passe votre site au crible (tests multi-écrans, vitesse de chargement Core Web Vitals, balises SEO, nom de domaine et certificat SSL) pour une mise en production sereine.",
    deliverable: "Site en ligne, rapide et prêt à accueillir vos premiers utilisateurs.",
  },
];

// Un petit anneau rempli selon l'avancement (0 à 100).
function Ring({ value }: { value: number }) {
  const r = 15;
  const c = 2 * Math.PI * r;
  return (
    <span className="rp-ring" aria-hidden="true">
      <svg width="38" height="38" viewBox="0 0 38 38">
        <circle cx="19" cy="19" r={r} fill="none" strokeWidth="4" className="rp-ring-track" />
        <circle
          cx="19"
          cy="19"
          r={r}
          fill="none"
          strokeWidth="4"
          strokeLinecap="round"
          className="rp-ring-value"
          strokeDasharray={`${(c * value) / 100} ${c}`}
          transform="rotate(-90 19 19)"
        />
      </svg>
      <b>{value}%</b>
    </span>
  );
}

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
            <div className="rp-step-top">
              <h3>
                <span className="sr-only">Étape {num(i)} : </span>
                {step.title}
              </h3>
              <span className="rp-step-go" aria-hidden="true">
                <ArrowUpRight size={14} />
              </span>
            </div>
            <p>{step.text}</p>
            <div className="rp-step-foot">
              <div>
                <strong>
                  {num(i)}
                  <small>/05</small>
                </strong>
                <span>
                  <b>Livrable :</b> {step.deliverable}
                </span>
              </div>
              <Ring value={(i + 1) * 20} />
            </div>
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
            <p className="rp-step-deliv">
              <b>Livrable :</b> {last.deliverable}
            </p>
          </div>
        </li>
      </ol>
    </section>
  );
}
