"use client";
// Section 3 de la page Reprise : les 5 étapes d'intervention.
// À gauche, la liste des étapes : celle qui est choisie s'ouvre (phrase + livrable).
// À droite, un panneau montre une petite maquette propre à l'étape choisie.
// Tous les textes restent dans la page (lus par Google), même repliés.
// Styles : app/styles/reprise-page.css (.rp-steps…)
import { useState } from "react";
import {
  Check,
  CircleCheck,
  Code2,
  Gauge,
  Lock,
  Palette,
  Plug,
  Rocket,
  ScanSearch,
  type LucideIcon,
} from "lucide-react";

const steps: { icon: LucideIcon; title: string; text: string; deliverable: string }[] = [
  {
    icon: ScanSearch,
    title: "Audit technique & UX",
    text: "J’analyse le code et les parcours pour savoir ce qui bloque et ce qu’on garde.",
    deliverable: "Rapport d’audit + devis fixe",
  },
  {
    icon: Palette,
    title: "Design & responsive",
    text: "J’efface l’effet « template IA » et je soigne l’affichage sur tous les écrans.",
    deliverable: "Interface soignée et fluide",
  },
  {
    icon: Code2,
    title: "Bugs & stabilisation",
    text: "Je corrige les erreurs et je nettoie le code pour que tout fonctionne.",
    deliverable: "Code propre, zéro erreur console",
  },
  {
    icon: Plug,
    title: "API & logique métier",
    text: "Je branche base de données, authentification, paiements et e-mails.",
    deliverable: "Fonctionnalités complètes et sécurisées",
  },
  {
    icon: Rocket,
    title: "QA, SEO & mise en ligne",
    text: "Tests multi-écrans, vitesse, SEO, domaine et SSL, puis lancement.",
    deliverable: "Site en ligne, prêt pour vos clients",
  },
];

// La maquette de chaque étape (décorative).
function StepVisual({ index }: { index: number }) {
  if (index === 0)
    return (
      <div className="rp-v-card">
        <span className="rp-v-tag">Audit</span>
        <strong>votre-projet</strong>
        <div className="rp-v-stats">
          <span>
            <b>72 %</b>
            <small>du code réutilisable</small>
          </span>
          <span>
            <b>6</b>
            <small>bugs bloquants</small>
          </span>
        </div>
        <ul className="rp-v-list">
          <li><Check size={12} /> Plan d’action</li>
          <li><Check size={12} /> Devis fixe</li>
        </ul>
      </div>
    );
  if (index === 1)
    return (
      <div className="rp-v-design">
        <div className="rp-v-card">
          <span className="rp-v-tag">Accueil</span>
          <strong>Votre produit, enfin crédible</strong>
          <span className="rp-v-bar" />
          <span className="rp-v-bar is-short" />
          <span className="rp-v-btn">Commencer</span>
        </div>
        <div className="rp-v-wire">
          <span />
          <span className="is-selected">
            <i className="tl" /><i className="tr" /><i className="bl" /><i className="br" />
            <em>Dieudonné</em>
          </span>
          <span />
        </div>
      </div>
    );
  if (index === 2)
    return (
      <div className="rp-v-card rp-v-console">
        <div className="rp-v-head">
          <span>Console</span>
          <b>0 erreur</b>
        </div>
        <p><CircleCheck size={13} /> Compiled successfully</p>
        <p><CircleCheck size={13} /> Types : aucune erreur</p>
        <p><CircleCheck size={13} /> Tous les parcours testés</p>
      </div>
    );
  if (index === 3)
    return (
      <div className="rp-v-stack">
        {[
          ["Stripe", "Paiements", "is-stripe", "S"],
          ["Supabase", "Base de données", "is-supa", ""],
          ["Authentification", "Connexion des clients", "", ""],
        ].map(([name, sub, cls, letter]) => (
          <div className="rp-v-row" key={name}>
            <span className={`rp-v-logo ${cls}`}>{letter || <Lock size={12} />}</span>
            <span>
              <b>{name}</b>
              <small>{sub}</small>
            </span>
            <em>Connecté</em>
          </div>
        ))}
      </div>
    );
  return (
    <div className="rp-v-card rp-v-live">
      <div className="rp-v-url">
        <Lock size={11} /> votre-site.com
      </div>
      <div className="rp-v-scores">
        {[
          ["98", "Performance"],
          ["100", "SEO"],
          ["100", "Accessibilité"],
        ].map(([v, l]) => (
          <span key={l}>
            <b>{v}</b>
            <small>{l}</small>
          </span>
        ))}
      </div>
      <span className="rp-v-online">
        <Gauge size={13} /> En ligne
      </span>
    </div>
  );
}

export function RepriseSteps() {
  const [active, setActive] = useState(0);
  return (
    <section className="rp-steps wrap" id="rp-etapes" aria-labelledby="rp-etapes-title">
      <div className="rp-steps-head">
        <h2 id="rp-etapes-title">Comment je reprends votre projet de A à Z</h2>
        <p>Une méthode structurée pour assainir la base existante et livrer un produit prêt pour la production.</p>
      </div>

      <div className="rp-steps-layout">
        <ol className="rp-steps-list">
          {steps.map((step, i) => {
            const Icon = step.icon;
            const open = i === active;
            return (
              <li key={step.title} className={open ? "is-open" : undefined}>
                <button type="button" aria-expanded={open} aria-controls={`rp-step-${i}`} onClick={() => setActive(i)}>
                  <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
                  <h3>
                    <span className="sr-only">Étape {i + 1} : </span>
                    {step.title}
                  </h3>
                </button>
                <div className="rp-steps-body" id={`rp-step-${i}`}>
                  <div>
                    <p>{step.text}</p>
                    <span className="rp-step-deliv">
                      <Check size={13} strokeWidth={2.6} aria-hidden="true" /> {step.deliverable}
                    </span>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="rp-steps-panel" aria-hidden="true">
          <span className="rp-steps-count">
            {String(active + 1).padStart(2, "0")}
            <small>/05</small>
          </span>
          <div className="rp-steps-visual" key={active}>
            <StepVisual index={active} />
          </div>
        </div>
      </div>
    </section>
  );
}
