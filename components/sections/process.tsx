"use client";
// La section « Comment se passe votre projet ? », en vue d'ensemble :
// - en haut : une petite étiquette, le grand titre à gauche, un bouton à droite ;
// - à gauche : les 3 étapes en onglets (icône + titre ; l'étape active, sur fond
//   gris, affiche son texte) ;
// - à droite : un grand panneau quadrillé avec, pour chaque étape, une carte
//   (brief, code, tests) et une icône 3D qui flotte.
// L'étape change toute seule, au clic ou au survol d'un onglet.
// Les textes sont dans lib/localized-content.ts (process).
// Les styles sont dans app/styles/process.css
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight, Check, Code2, Lightbulb, Rocket, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { copy } from "@/lib/localized-content";

const DURATION = 5200; // temps passé sur chaque étape avant la suivante
const icons = [Lightbulb, Code2, Rocket];
// Les icônes 3D (public/images/process, voir ATTRIBUTION.md).
const emojis = ["/images/process/idee.png", "/images/process/conception.png", "/images/process/lancement.png"];

/** Étape 1 : le brief, sous forme de liste cochée. */
function BriefCard({ items, en }: { items: readonly string[]; en: boolean }) {
  return (
    <>
      <p className="pr-file">brief.md</p>
      <ul className="pr-check">
        {items.map((item) => (
          <li key={item}>
            <Check size={13} strokeWidth={2.6} /> {item}
          </li>
        ))}
        <li className="is-todo">{en ? "Next: first mockup" : "Ensuite : première maquette"}</li>
      </ul>
    </>
  );
}

/** Étape 2 : quelques lignes de code, numérotées et colorées. */
function CodeCard({ en }: { en: boolean }) {
  const t = (s: string) => <span className="t-tag">{s}</span>;
  const a = (s: string) => <span className="t-attr">{s}</span>;
  const v = (s: string) => <span className="t-val">{s}</span>;
  const lines: ReactNode[] = [
    <>{t("<section")} {a("className")}={v('"hero"')}{t(">")}</>,
    <>  {t("<h1>")}{"{"}{en ? "title" : "titre"}{"}"}{t("</h1>")}</>,
    <>  {t("<p>")}{"{"}{en ? "tagline" : "accroche"}{"}"}{t("</p>")}</>,
    <>  {t("<Button")} {a("href")}={v('"/contact"')}{t(">")}</>,
    <>    {en ? "Let’s talk" : "Parlons-en"}</>,
    <>  {t("</Button>")}</>,
    <>{t("</section>")}</>,
  ];
  return (
    <>
      <p className="pr-file">hero.tsx</p>
      <ol className="pr-code">
        {lines.map((line, i) => (
          <li key={i}>
            <code>{line}</code>
          </li>
        ))}
      </ol>
    </>
  );
}

/** Étape 3 : le rapport de tests avant la mise en ligne. */
function TestCard({ en }: { en: boolean }) {
  const rows = en
    ? [
        ["Mobile & desktop", "OK"],
        ["Forms", "OK"],
        ["Performance", "98"],
        ["Accessibility", "100"],
        ["SEO", "100"],
      ]
    : [
        ["Mobile & ordinateur", "OK"],
        ["Formulaires", "OK"],
        ["Performance", "98"],
        ["Accessibilité", "100"],
        ["SEO", "100"],
      ];
  return (
    <>
      <p className="pr-file">{en ? "launch-report" : "rapport-mise-en-ligne"}</p>
      <ul className="pr-report">
        {rows.map(([label, value]) => (
          <li key={label}>
            <span>{label}</span>
            <b>{value}</b>
          </li>
        ))}
      </ul>
    </>
  );
}

export function Process() {
  const { language } = useLanguage();
  const en = language === "en";
  const text = copy[language].process;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // L'étape avance toute seule, sauf au survol ou si l'on préfère moins d'animations.
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % text.steps.length), DURATION);
    return () => window.clearInterval(id);
  }, [paused, text.steps.length]);

  const choose = (i: number) => {
    setPaused(true);
    setActive(i);
  };

  return (
    <section className="pr section-anchor" id="methode" aria-labelledby="methode-title">
      <div className="wrap">
        <div className="pr-top">
          <div>
            <p className="pr-badge">
              <Sparkles size={13} aria-hidden="true" /> {en ? "My process" : "Ma méthode"}
            </p>
            <h2 id="methode-title">
              {text.title[0]} {text.title[1]}
            </h2>
          </div>
          <Link href="/contact" className="pr-cta">
            {en ? "Let’s talk about your project" : "Parlons de votre projet"} <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="pr-body" onMouseLeave={() => setPaused(false)}>
          {/* Les onglets : tout le texte reste dans la page (lu par Google) */}
          <div className="pr-tabs" role="tablist" aria-orientation="vertical" aria-label={text.intro}>
            {text.steps.map((step, i) => {
              const Icon = icons[i];
              const isActive = i === active;
              return (
                // Toute la ligne est cliquable ; le bouton (dans le titre) porte le focus clavier.
                <div
                  key={step.title}
                  className={`pr-tab${isActive ? " is-active" : ""}`}
                  onClick={() => choose(i)}
                  onMouseEnter={() => choose(i)}
                >
                  <span className="pr-icon" aria-hidden="true">
                    <Icon size={15} />
                  </span>
                  <span className="pr-tab-text">
                    <span className="pr-tab-label">{step.label}</span>
                    <h3>
                      <button
                        type="button"
                        role="tab"
                        id={`pr-tab-${i}`}
                        aria-selected={isActive}
                        aria-controls="pr-panel"
                        tabIndex={isActive ? 0 : -1}
                        onKeyDown={(e) => {
                          const n = text.steps.length;
                          const next = e.key === "ArrowDown" ? (i + 1) % n : e.key === "ArrowUp" ? (i + n - 1) % n : -1;
                          if (next < 0) return;
                          e.preventDefault();
                          choose(next);
                          document.getElementById(`pr-tab-${next}`)?.focus();
                        }}
                      >
                        {step.title}
                      </button>
                    </h3>
                    <span className="pr-tab-more">
                      <span>{step.text}</span>
                    </span>
                  </span>
                </div>
              );
            })}
          </div>

          {/* Le panneau de droite : une carte par étape, en fondu */}
          <div className="pr-panel" id="pr-panel" role="tabpanel" aria-labelledby={`pr-tab-${active}`}>
            <div className="pr-cells" aria-hidden="true">
              {Array.from({ length: 12 }, (_, i) => (
                <span key={i} />
              ))}
            </div>
            {text.steps.map((step, i) => (
              <div key={step.title} className={`pr-scene${i === active ? " is-active" : ""}`} aria-hidden={i !== active}>
                <Image className="pr-emoji" src={emojis[i]} alt="" width={128} height={128} />
                <div className="pr-card">
                  <span className="pr-dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  {i === 0 && <BriefCard items={step.tags} en={en} />}
                  {i === 1 && <CodeCard en={en} />}
                  {i === 2 && <TestCard en={en} />}
                  <span className="pr-pill">{step.tags.join(" · ")}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
