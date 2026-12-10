// Les trois illustrations de la section Services.
// Chacune montre un volume gris (ce qui existe) et un volume en pointillés
// (ce qu'on construit ensemble), avec une touche de vert citron du logo.
// Purement décoratives : aria-hidden, le texte à côté porte le sens.

const dash = { className: "sv-dash", fill: "none", stroke: "#2a2a30", strokeWidth: 1.3, strokeDasharray: "4 3.2", strokeLinejoin: "round" as const };

/** Création de sites web : un bloc posé, un second bloc à construire au-dessus. */
export function BuildIllustration() {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="sv-b-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbfbfb" />
          <stop offset="1" stopColor="#d9d9d9" />
        </linearGradient>
        <linearGradient id="sv-b-left" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e4e4e4" />
          <stop offset="1" stopColor="#c4c4c4" />
        </linearGradient>
        <linearGradient id="sv-b-right" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d2d2d2" />
          <stop offset="1" stopColor="#ababab" />
        </linearGradient>
        <linearGradient id="sv-b-ghost" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#f1f1f1" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="116" rx="42" ry="3.5" fill="#000" opacity="0.08" />
      {/* Bloc du bas : plein */}
      <path d="M16 78 L60 102 L60 118 L16 94 Z" fill="url(#sv-b-left)" />
      <path d="M60 102 L104 78 L104 94 L60 118 Z" fill="url(#sv-b-right)" />
      <path d="M60 54 L104 78 L60 102 L16 78 Z" fill="url(#sv-b-top)" />
      {/* Grille d'aération sur la face gauche */}
      <g transform="matrix(1 0.545 0 1 16 78)" fill="#55555c" opacity="0.55">
        {[0, 1, 2].map((row) =>
          [0, 1, 2, 3, 4, 5].map((col) => (
            <circle key={`${row}-${col}`} cx={7 + col * 6} cy={4 + row * 4} r="1.2" />
          )),
        )}
      </g>
      {/* Bloc du haut : en pointillés (il flotte, voir services.css) */}
      <g className="sv-ghost">
      <path d="M16 56 L60 32 L104 56 L104 78 L60 102 L16 78 Z" fill="url(#sv-b-ghost)" />
      <path d="M16 56 L60 32 L104 56 L104 78 L60 102 L16 78 Z" {...dash} />
      <path d="M16 56 L60 80 L104 56 M60 80 L60 102" {...dash} />
      {/* Touche citron sur le dessus */}
      <path d="M60 49 L72 56 L60 63 L48 56 Z" fill="#d5f82c" />
      </g>
    </svg>
  );
}

/** Refonte & expérience utilisateur : l'ancienne interface, la nouvelle par-dessus. */
export function RedesignIllustration() {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="sv-r-solid" cx="0.3" cy="0.25" r="0.9">
          <stop offset="0" stopColor="#fdfdfd" />
          <stop offset="0.6" stopColor="#e2e2e2" />
          <stop offset="1" stopColor="#bdbdbd" />
        </radialGradient>
        <linearGradient id="sv-r-ghost" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.96" />
          <stop offset="1" stopColor="#f3f3f3" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <ellipse cx="66" cy="110" rx="36" ry="4.5" fill="#000" opacity="0.07" />
      {/* Fenêtre du fond : pleine */}
      <rect x="40" y="38" width="68" height="64" rx="14" fill="url(#sv-r-solid)" />
      <g fill="#9a9aa0">
        <circle cx="52" cy="49" r="2" />
        <circle cx="58" cy="49" r="2" />
        <circle cx="64" cy="49" r="2" />
      </g>
      {/* Fenêtre de devant : en pointillés (elle flotte, voir services.css) */}
      <g className="sv-ghost">
      <rect x="12" y="18" width="68" height="64" rx="14" fill="url(#sv-r-ghost)" />
      <rect x="12" y="18" width="68" height="64" rx="14" {...dash} />
      <path d="M12 34 H80" {...dash} />
      <g fill="#2a2a30">
        <circle cx="23" cy="26" r="1.8" />
        <circle cx="29" cy="26" r="1.8" />
        <circle cx="35" cy="26" r="1.8" />
      </g>
      <rect x="22" y="44" width="34" height="5" rx="2.5" fill="#d8d8dc" />
      <rect x="22" y="54" width="46" height="4" rx="2" fill="#e6e6e9" />
      {/* Touche citron : le bouton d'action */}
      <rect x="22" y="66" width="24" height="8" rx="4" fill="#d5f82c" />
      </g>
    </svg>
  );
}

/** Reprise & finalisation : la base existante, la partie qui reste à terminer. */
export function FinishIllustration() {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="sv-f-side" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#c9c9c9" />
          <stop offset="0.35" stopColor="#e9e9e9" />
          <stop offset="1" stopColor="#b5b5b5" />
        </linearGradient>
        <radialGradient id="sv-f-top" cx="0.5" cy="0.2" r="0.9">
          <stop offset="0" stopColor="#9d9da2" />
          <stop offset="1" stopColor="#efefef" />
        </radialGradient>
        <linearGradient id="sv-f-ghost" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.92" />
          <stop offset="1" stopColor="#f4f4f4" stopOpacity="0.85" />
        </linearGradient>
      </defs>
      <ellipse cx="52" cy="112" rx="42" ry="5" fill="#000" opacity="0.07" />
      {/* Cylindre du bas : plein */}
      <path d="M12 74 V96 A40 13 0 0 0 92 96 V74 Z" fill="url(#sv-f-side)" />
      <ellipse cx="52" cy="74" rx="40" ry="13" fill="url(#sv-f-top)" />
      {/* Cylindre du haut : en pointillés (il flotte, voir services.css) */}
      <g className="sv-ghost">
      <path d="M38 36 V64 A34 11 0 0 0 106 64 V36 Z" fill="url(#sv-f-ghost)" />
      <ellipse cx="72" cy="36" rx="34" ry="11" fill="#fff" fillOpacity="0.95" />
      <path d="M38 36 V64 A34 11 0 0 0 106 64 V36" {...dash} />
      <ellipse cx="72" cy="36" rx="34" ry="11" {...dash} />
      {/* Touche citron : l'anneau du haut */}
      <ellipse cx="72" cy="36" rx="12" ry="4" fill="#d5f82c" />
      </g>
    </svg>
  );
}

/** Optimisation SEO & performance : des barres qui montent, la prochaine en pointillés. */
export function SeoIllustration() {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="sv-s-bar" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6f6f6" />
          <stop offset="0.55" stopColor="#dcdcdc" />
          <stop offset="1" stopColor="#b9b9b9" />
        </linearGradient>
        <linearGradient id="sv-s-ghost" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#f3f3f3" stopOpacity="0.88" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="110" rx="46" ry="4.5" fill="#000" opacity="0.07" />
      {/* Barres pleines : les résultats actuels */}
      <rect x="14" y="78" width="20" height="28" rx="7" fill="url(#sv-s-bar)" />
      <rect x="39" y="62" width="20" height="44" rx="7" fill="url(#sv-s-bar)" />
      <rect x="64" y="48" width="20" height="58" rx="7" fill="url(#sv-s-bar)" />
      {/* Barre en pointillés : la progression à venir (elle flotte, voir services.css) */}
      <g className="sv-ghost">
        <rect x="89" y="24" width="20" height="82" rx="7" fill="url(#sv-s-ghost)" />
        <rect x="89" y="24" width="20" height="82" rx="7" {...dash} />
        {/* Touche citron : le sommet atteint */}
        <circle cx="99" cy="36" r="5" fill="#d5f82c" />
      </g>
      {/* Courbe de progression en pointillés */}
      <path d="M24 70 L49 55 L74 41 L86 33" {...dash} />
    </svg>
  );
}
