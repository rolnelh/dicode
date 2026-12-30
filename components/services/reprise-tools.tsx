// Section de la page Reprise : les outils IA dont viennent les projets que je reprends.
// À gauche le titre et le texte, à droite un cercle : le logo Dicode au centre,
// les logos des outils en orbite autour (rotation lente, coupée si l'animation est réduite).
// Logos : lib/ai-tools.ts ; styles : app/styles/reprise-page.css (.rp-tools…)
import type { CSSProperties } from "react";
import { aiTools } from "@/lib/ai-tools";
import { Logo } from "@/components/ui/logo";

export function RepriseTools() {
  return (
    <section className="rp-tools wrap" aria-labelledby="rp-tools-title">
      <div className="rp-tools-text">
        <h2 id="rp-tools-title">Quel que soit l’outil IA qui a généré votre code</h2>
        <p>
          Claude, ChatGPT, Cursor, v0, Lovable ou Bolt : je reprends le code là où l’outil s’arrête, je le
          corrige et je le mets en ligne.
        </p>
      </div>

      <div className="rp-orbit" aria-hidden="true">
        <span className="rp-orbit-ring is-outer" />
        <span className="rp-orbit-ring is-inner" />
        <span className="rp-orbit-center">
          <Logo variant="mark" strokeWidth={14} />
        </span>
        <ul className="rp-orbit-track">
          {aiTools.map((tool, i) => (
            <li key={tool.name} style={{ "--a": `${(360 / aiTools.length) * i}deg` } as CSSProperties}>
              <span className="rp-orbit-logo" title={tool.name}>
                <svg viewBox="0 0 24 24" width="20" height="20" fill={tool.color}>
                  <path d={tool.path} />
                </svg>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <p className="sr-only">
        Outils pris en charge : {aiTools.map((t) => t.name).join(", ")}, ChatGPT, Lovable, Bolt.
      </p>
    </section>
  );
}
