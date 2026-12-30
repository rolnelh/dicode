// Section 2 de la page Reprise : « Vous reconnaissez cette situation ? »
// 4 cartes : un titre, un texte, puis une petite maquette d'interface (en HTML, sans image)
// qui illustre le blocage et s'estompe vers le bas. Styles : app/styles/reprise-page.css (.rp-sym…)
import { Check, CircleAlert, Gauge, Lock, Plug, SearchX, TriangleAlert } from "lucide-react";

const cards = [
  {
    title: "Chaque correction casse autre chose",
    text: "L’IA casse une fonctionnalité dès qu’elle en corrige une autre et les erreurs s’accumulent dans la console.",
    visual: "console",
  },
  {
    title: "Un design qui fait « template »",
    text: "Le design garde un aspect « générique » qui manque de crédibilité ou s’affiche mal sur mobile.",
    visual: "mobile",
  },
  {
    title: "Les vrais outils ne se branchent pas",
    text: "Impossible de brancher les vrais outils : paiements Stripe, authentification, base de données Supabase ou formulaires sécurisés.",
    visual: "integrations",
  },
  {
    title: "La peur de mettre en ligne",
    text: "Vous n’osez pas le mettre en ligne par peur des failles de sécurité, d’un site lent ou invisible sur Google.",
    visual: "launch",
  },
] as const;

// 1. Une console pleine d'erreurs
function ConsoleMock() {
  return (
      <div className="rp-mock rp-mock-console">
        <div className="rp-mock-head">
          <span>Console</span>
          <b className="is-red">3</b>
        </div>
        <p className="is-error">
          <CircleAlert size={13} /> TypeError: Cannot read properties of undefined
        </p>
        <p className="is-warn">
          <TriangleAlert size={13} /> Warning: Each child in a list should have a unique “key”
        </p>
        <p className="is-error">
          <CircleAlert size={13} /> Error: Hydration failed
        </p>
        <p className="is-muted">at Dashboard (page.tsx:42)</p>
      </div>
  );
}

// 2. Un téléphone au design générique, avec un bouton qui sort de l'écran
function PhoneMock() {
  return (
      <div className="rp-mock rp-mock-phone">
        <span className="rp-mock-notch" />
        <span className="rp-mock-tag">Template IA</span>
        <strong>Welcome to your amazing app</strong>
        <span className="rp-mock-line" />
        <span className="rp-mock-line is-short" />
        <span className="rp-mock-overflow">Get started now →</span>
      </div>
  );
}

// 3. Des services (paiement, base de données, connexion) qui ne sont pas branchés
function IntegrationsMock() {
  return (
      <div className="rp-mock rp-mock-list">
        <div className="rp-mock-row">
          <span className="rp-mock-logo is-stripe">S</span>
          <span>
            <b>Stripe</b>
            <small>Paiements</small>
          </span>
          <em className="is-off">Non connecté</em>
        </div>
        <div className="rp-mock-row is-raised">
          <span className="rp-mock-logo is-supa">
            <Plug size={13} />
          </span>
          <span>
            <b>Supabase</b>
            <small>Base de données</small>
          </span>
          <em className="is-error">Erreur 401</em>
        </div>
        <div className="rp-mock-row">
          <span className="rp-mock-logo">
            <Lock size={13} />
          </span>
          <span>
            <b>Authentification</b>
            <small>Connexion des clients</small>
          </span>
          <em>À configurer</em>
        </div>
      </div>
  );
}

// 4. La liste de vérifications avant la mise en ligne, avec le point qui bloque en noir
function LaunchMock() {
  return (
    <div className="rp-mock rp-mock-checks">
      <p>
        <Lock size={13} /> Clé d’API visible dans le code
      </p>
      <p>
        <Gauge size={13} /> Chargement mobile : 4,8 s
      </p>
      <p className="is-dark">
        <SearchX size={14} /> Page introuvable sur Google
      </p>
      <p>
        <Check size={13} /> Nom de domaine
      </p>
      <p>
        <Check size={13} /> Certificat SSL
      </p>
    </div>
  );
}

// Associe le nom de la maquette (champ « visual » des cartes) à sa fonction
const MOCKS = {
  console: ConsoleMock,
  mobile: PhoneMock,
  integrations: IntegrationsMock,
  launch: LaunchMock,
};

export function RepriseSymptoms() {
  return (
    <section className="rp-sym wrap" aria-labelledby="rp-symptomes">
      <div className="rp-sym-head">
        <h2 id="rp-symptomes">Vous reconnaissez cette situation&nbsp;?</h2>
        <p>
          Les outils IA permettent d’aller très vite au début, mais finissent souvent par tourner en rond dès que le
          projet devient sérieux.
        </p>
      </div>
      <ul className="rp-sym-grid">
        {cards.map((card) => {
          const Mock = MOCKS[card.visual];
          return (
            <li key={card.title}>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              {/* La maquette est décorative : les lecteurs d'écran l'ignorent */}
              <div className="rp-sym-visual" aria-hidden="true">
                <Mock />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
