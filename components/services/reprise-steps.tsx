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

// ===== Les maquettes, une par étape (décoratives) =====

// Étape 1 : le résultat de l'audit
function AuditMock() {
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
        <li>
          <Check size={12} /> Plan d’action
        </li>
        <li>
          <Check size={12} /> Devis fixe
        </li>
      </ul>
    </div>
  );
}

// Étape 2 : une carte soignée, à côté d'une colonne en cours de design
function DesignMock() {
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
          <i className="tl" />
          <i className="tr" />
          <i className="bl" />
          <i className="br" />
          <em>Dieudonné</em>
        </span>
        <span />
      </div>
    </div>
  );
}

// Étape 3 : une console sans erreur
function ConsoleMock() {
  return (
    <div className="rp-v-card rp-v-console">
      <div className="rp-v-head">
        <span>Console</span>
        <b>0 erreur</b>
      </div>
      <p>
        <CircleCheck size={13} /> Compiled successfully
      </p>
      <p>
        <CircleCheck size={13} /> Types : aucune erreur
      </p>
      <p>
        <CircleCheck size={13} /> Tous les parcours testés
      </p>
    </div>
  );
}

// Étape 4 : les services branchés.
// logo = la lettre affichée dans le carré ; sans lettre, on affiche un cadenas.
const SERVICES = [
  { name: "Stripe", sub: "Paiements", color: "is-stripe", logo: "S" },
  { name: "Supabase", sub: "Base de données", color: "is-supa", logo: "" },
  { name: "Authentification", sub: "Connexion des clients", color: "", logo: "" },
];

function ApiMock() {
  return (
    <div className="rp-v-stack">
      {SERVICES.map((service) => (
        <div className="rp-v-row" key={service.name}>
          <span className={`rp-v-logo ${service.color}`}>{service.logo || <Lock size={12} />}</span>
          <span>
            <b>{service.name}</b>
            <small>{service.sub}</small>
          </span>
          <em>Connecté</em>
        </div>
      ))}
    </div>
  );
}

// Étape 5 : le site en ligne, avec ses scores
const SCORES = [
  { value: "98", label: "Performance" },
  { value: "100", label: "SEO" },
  { value: "100", label: "Accessibilité" },
];

function LiveMock() {
  return (
    <div className="rp-v-card rp-v-live">
      <div className="rp-v-url">
        <Lock size={11} /> votre-site.com
      </div>
      <div className="rp-v-scores">
        {SCORES.map((score) => (
          <span key={score.label}>
            <b>{score.value}</b>
            <small>{score.label}</small>
          </span>
        ))}
      </div>
      <span className="rp-v-online">
        <Gauge size={13} /> En ligne
      </span>
    </div>
  );
}

// La maquette de chaque étape, dans l'ordre des étapes
const MOCKS = [AuditMock, DesignMock, ConsoleMock, ApiMock, LiveMock];

export function RepriseSteps() {
  // Le numéro de l'étape ouverte (0 = la première)
  const [active, setActive] = useState(0);
  const ActiveMock = MOCKS[active];
  return (
    <section className="rp-steps wrap" id="rp-etapes" aria-labelledby="rp-etapes-title">
      <div className="rp-steps-head">
        <h2 id="rp-etapes-title">Comment je reprends votre projet de A à Z</h2>
        <p>
          Une méthode structurée pour assainir la base existante et livrer un produit prêt pour la production.
        </p>
      </div>

      <div className="rp-steps-layout">
        <ol className="rp-steps-list">
          {steps.map((step, i) => {
            const Icon = step.icon;
            const open = i === active; // cette étape est-elle ouverte ?
            return (
              <li key={step.title} className={open ? "is-open" : undefined}>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`rp-step-${i}`}
                  onClick={() => setActive(i)}
                >
                  <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
                  <h3>
                    <span className="sr-only">Étape {i + 1} : </span>
                    {step.title}
                  </h3>
                </button>
                {/* Le texte reste dans la page même replié : Google le lit. Le CSS l'ouvre en douceur. */}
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

        {/* Le panneau de droite : le numéro et la maquette de l'étape ouverte */}
        <div className="rp-steps-panel" aria-hidden="true">
          <span className="rp-steps-count">
            {String(active + 1).padStart(2, "0")}
            <small>/05</small>
          </span>
          {/* key={active} : la maquette est recréée à chaque changement, ce qui relance son animation */}
          <div className="rp-steps-visual" key={active}>
            <ActiveMock />
          </div>
        </div>
      </div>
    </section>
  );
}
