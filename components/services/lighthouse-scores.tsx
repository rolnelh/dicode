"use client";
// La section des scores Lighthouse : une grande jauge (Performance) et la liste des 4 scores,
// avec un choix Mobile / Ordinateur. Les chiffres sont de vraies mesures : lib/lighthouse-scores.ts
// Styles : app/styles/service-page.css (.lh-…)
import { useState } from "react";
import { lighthouse, type Form } from "@/lib/lighthouse-scores";

// Couleur d'un score, comme dans Lighthouse : vert ≥ 90, orange ≥ 50, rouge en dessous.
const tone = (score: number) => (score >= 90 ? "good" : score >= 50 ? "mid" : "low");
const badge = (score: number) => (score >= 90 ? "Excellent" : score >= 50 ? "À améliorer" : "Faible");

// Un arc de cercle rempli selon le score (0 à 100).
function Gauge({
  score,
  size,
  stroke,
  arc = 1,
}: {
  score: number;
  size: number;
  stroke: number;
  arc?: number;
}) {
  const r = (size - stroke) / 2;
  const full = 2 * Math.PI * r;
  const track = full * arc;
  const value = track * (score / 100);
  // arc < 1 : jauge ouverte en bas (comme un compteur), centrée.
  const rotate = 90 + (360 * (1 - arc)) / 2;
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      aria-hidden="true"
      className={`lh-gauge is-${tone(score)}`}
    >
      <g transform={`rotate(${rotate} ${size / 2} ${size / 2})`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          className="lh-track"
          strokeDasharray={`${track} ${full}`}
          strokeLinecap="round"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          className="lh-value"
          strokeDasharray={`${value} ${full}`}
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export function LighthouseScores() {
  const [form, setForm] = useState<Form>("mobile");
  const data = lighthouse.results[form];
  const perf = data.find((c) => c.id === "performance")!;

  return (
    <section className="spg-block lh wrap" aria-labelledby="lh-title">
      <div className="lh-head">
        <h2 id="lh-title">
          Des sites rapides, <em>mesurés par Google</em>
        </h2>
        <p>
          Les scores Lighthouse de cette page, l’outil de Google qui note la vitesse, l’accessibilité, les
          bonnes pratiques et le référencement d’un site sur 100.
        </p>
        <div className="lh-switch" role="group" aria-label="Appareil">
          {(["mobile", "desktop"] as Form[]).map((f) => (
            <button key={f} type="button" aria-pressed={form === f} onClick={() => setForm(f)}>
              {f === "mobile" ? "Mobile" : "Ordinateur"}
            </button>
          ))}
        </div>
      </div>

      <div className="lh-card">
        <div className="lh-main">
          <Gauge score={perf.score} size={210} stroke={14} arc={0.75} />
          <div className="lh-main-text">
            <strong>{perf.score}</strong>
            <span>Performance</span>
          </div>
          <span className={`lh-badge is-${tone(perf.score)}`}>{badge(perf.score)}</span>
        </div>

        <ul className="lh-list">
          {data.map((c) => (
            <li key={c.id}>
              <span className="lh-mini">
                <Gauge score={c.score} size={44} stroke={4} />
                <b>{c.score}</b>
              </span>
              <span className="lh-list-text">
                <strong>{c.label}</strong>
                <span>{c.text}</span>
              </span>
              <span className={`lh-badge is-${tone(c.score)}`}>{badge(c.score)}</span>
            </li>
          ))}
        </ul>
        <p className="lh-note">{lighthouse.note}</p>
      </div>
    </section>
  );
}
