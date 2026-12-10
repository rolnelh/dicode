"use client";
// La section « Comment se passe votre projet ? » : à gauche, trois boîtes
// isométriques posées sur une grille (une par étape, avec son étiquette gravée
// et ses LED) ; à droite, la liste des étapes. L'étape active allume sa boîte,
// qui se soulève. L'étape change toute seule, ou au survol d'une étape.
// Les textes sont dans lib/localized-content.ts (process).
// Les styles sont dans app/styles/process.css
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { copy } from "@/lib/localized-content";

// Durée d'une étape avant de passer à la suivante (la ligne citron se remplit pendant ce temps).
const DURATION = 4200;

// --- Géométrie isométrique (unités du viewBox) ---
const S = 150; // côté de la boîte
const H = 44; // hauteur de la boîte
const EX = [0.866, 0.5]; // axe qui descend vers la droite
const EY = [-0.866, 0.5]; // axe qui descend vers la gauche
const STEP = 206; // distance entre deux boîtes, le long de EX

type Pt = [number, number];
const add = (p: Pt, v: number[], k: number): Pt => [p[0] + v[0] * k, p[1] + v[1] * k];
const pts = (...list: Pt[]) => list.map((p) => p.map((n) => +n.toFixed(1)).join(",")).join(" ");

function Box({ index, active, label, name }: { index: number; active: boolean; label: string; name: string }) {
  const top: Pt = add([0, 0], EX, index * STEP); // coin arrière
  const right = add(top, EX, S);
  const left = add(top, EY, S);
  const front = add(right, EY, S);
  const down = (p: Pt): Pt => [p[0], p[1] + H];
  const center = add(top, [0, 1], S / 2);
  // Les vis, un peu en retrait de chaque coin du dessus.
  const screws = [add(top, [0, 1], 9), add(right, [-1, 0], 13), add(front, [0, -1], 9), add(left, [1, 0], 13)];

  return (
    <g className={`pr-box${active ? " is-active" : ""}`}>
      <ellipse className="pr-box-shadow" cx={center[0]} cy={center[1] + H + 26} rx={S * 0.86} ry={S * 0.42} />
      <g className="pr-box-body">
        {/* Les trois faces */}
        <polygon className="pr-face-left" points={pts(left, front, down(front), down(left))} />
        <polygon className="pr-face-right" points={pts(front, right, down(right), down(front))} />
        <polygon className="pr-face-top" points={pts(top, right, front, left)} />
        {screws.map(([x, y], i) => (
          <circle key={i} className="pr-screw" cx={x} cy={y} r="1.7" />
        ))}
        {/* La LED de coin, et le voyant central de l'étape active */}
        <circle className="pr-led" cx={right[0] - 22} cy={right[1] + 1} r="2.6" />
        <ellipse className="pr-halo" cx={center[0]} cy={center[1]} rx="30" ry="17" />
        <ellipse className="pr-ring" cx={center[0]} cy={center[1]} rx="16" ry="9.2" />
        <ellipse className="pr-dot" cx={center[0]} cy={center[1]} rx="5.4" ry="3.2" />
        {/* L'étiquette gravée, sur la face gauche */}
        <g transform={`matrix(${EX[0]} ${EX[1]} 0 1 ${left[0]} ${left[1]})`}>
          <text className="pr-engrave" x="18" y={H / 2 + 4}>
            {label}
          </text>
          <text className="pr-engrave pr-engrave-soft" x="92" y={H / 2 + 4}>
            {name}
          </text>
        </g>
        {/* Les voyants, sur la face droite */}
        <g transform={`matrix(${EX[0]} ${-EX[1]} 0 1 ${front[0]} ${front[1]})`}>
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} className="pr-pip" cx={S - 50 + i * 8} cy={H / 2} r="2" style={{ animationDelay: `${i * 0.18}s` }} />
          ))}
        </g>
      </g>
    </g>
  );
}

/** Le sol : une grille isométrique, centrée sur la boîte du milieu, qui s'efface vers les bords. */
function Floor() {
  const c = add(add([0, 0], EX, STEP), [0, 1], S / 2 + H);
  const g = 46; // pas de la grille
  const L = 520; // demi-longueur des lignes
  const lines = [];
  for (let k = -10; k <= 10; k++) {
    const a = add(c, EY, k * g); // lignes parallèles à EX
    const b = add(c, EX, k * g); // lignes parallèles à EY
    const [a1, a2] = [add(a, EX, -L), add(a, EX, L)];
    const [b1, b2] = [add(b, EY, -L), add(b, EY, L)];
    lines.push(<line key={`x${k}`} x1={a1[0]} y1={a1[1]} x2={a2[0]} y2={a2[1]} />);
    lines.push(<line key={`y${k}`} x1={b1[0]} y1={b1[1]} x2={b2[0]} y2={b2[1]} />);
  }
  return (
    <g className="pr-floor" mask="url(#pr-fade)">
      {lines}
    </g>
  );
}

export function Process() {
  const { language } = useLanguage();
  const text = copy[language].process;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // L'étape active avance toute seule, sauf au survol ou si l'on préfère moins d'animations.
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % text.steps.length), DURATION);
    return () => window.clearInterval(id);
  }, [paused, text.steps.length]);

  return (
    <section className="pr section-anchor" id="methode">
      <div className="wrap">
        <div className="pr-head">
          <h2>
            {text.title[0]} <span className="pr-hl">{text.title[1]}</span>
          </h2>
          <p>{text.intro}</p>
        </div>

        <div className="pr-body">
          <div className="pr-scene">
            <svg viewBox="-170 -30 700 480" aria-hidden="true" focusable="false">
              <defs>
                <radialGradient id="pr-fade-g" cx="0.5" cy="0.5" r="0.55">
                  <stop offset="0.45" stopColor="#fff" />
                  <stop offset="1" stopColor="#000" />
                </radialGradient>
                <mask id="pr-fade">
                  <rect x="-170" y="-30" width="700" height="480" fill="url(#pr-fade-g)" />
                </mask>
              </defs>
              <Floor />
              {text.steps.map((step, i) => {
                const [label, name = ""] = step.label.split(" · ");
                return <Box key={step.title} index={i} active={i === active} label={label.toUpperCase()} name={name.toUpperCase()} />;
              })}
            </svg>
          </div>

          <ol className="pr-steps" onMouseLeave={() => setPaused(false)}>
            {text.steps.map((step, i) => {
              const [label, name = ""] = step.label.split(" · ");
              const isActive = i === active;
              return (
                <li
                  key={step.title}
                  className={isActive ? "is-active" : undefined}
                  onMouseEnter={() => {
                    setPaused(true);
                    setActive(i);
                  }}
                >
                  {/* La pastille numérotée, sur la ligne qui relie les étapes */}
                  <span className="pr-num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {/* La ligne vers l'étape suivante, qui se remplit pendant l'étape active */}
                  {i < text.steps.length - 1 && (
                    <span className="pr-track" aria-hidden="true">
                      <span key={isActive ? `on-${active}` : "off"} className={paused ? "is-paused" : undefined} />
                    </span>
                  )}
                  <button
                    type="button"
                    className="pr-toggle"
                    aria-expanded={isActive}
                    aria-controls={`pr-panel-${i}`}
                    onClick={() => {
                      setPaused(true);
                      setActive(i);
                    }}
                  >
                    <span className="pr-label">
                      {label} <span>· {name}</span>
                    </span>
                    <h3>{step.title}</h3>
                  </button>
                  {/* Le détail : toujours dans la page (lu par Google), déplié sur l'étape active */}
                  <div className="pr-panel" id={`pr-panel-${i}`}>
                    <div>
                      <p>{step.text}</p>
                      <ul className="pr-tags">
                        {step.tags.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
