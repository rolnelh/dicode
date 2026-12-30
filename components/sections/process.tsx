"use client";
// La section « Comment se passe votre projet ? » : un en-tête (badge, titre, phrase),
// puis trois cartes pastel, une par étape. Dans chaque carte, une étiquette centrale
// (icône + nom de l'étape) entourée d'étiquettes éparpillées et inclinées (les tâches),
// qui se resserrent au survol. Le texte de l'étape est en bas de la carte.
// Les textes sont dans lib/localized-content.ts (process).
// Les styles sont dans app/styles/process.css
import { useEffect, useRef } from "react";
import { Lightbulb, PenTool, Rocket, type LucideIcon } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { copy } from "@/lib/localized-content";

const ICONS: LucideIcon[] = [Lightbulb, PenTool, Rocket]; // une icône par étape
const TONES = ["sky", "butter", "mint"]; // couleur de fond de chaque carte
// Position (en %) et inclinaison des étiquettes éparpillées autour du centre.
const SPOTS = [
  { x: 24, y: 22, r: -12 },
  { x: 74, y: 26, r: 10 },
  { x: 66, y: 80, r: -8 },
  { x: 28, y: 76, r: 9 },
];

export function Process() {
  const root = useRef<HTMLElement>(null);
  const { language } = useLanguage();
  const text = copy[language].process;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    // Quand la langue change, on surveille aussi les éléments pas encore apparus.
    const targets = el.querySelectorAll(".pr-reveal:not(.is-in)");
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      targets.forEach((t) => t.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          // Visible, ou déjà dépassé (page rechargée plus bas) : on l'affiche.
          if (e.isIntersecting || e.boundingClientRect.top < 0) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [language]);

  return (
    <section ref={root} className="pr section-anchor" id="methode" aria-labelledby="methode-title">
      <div className="wrap">
        <div className="pr-head pr-reveal">
          <p className="pr-badge">
            <span>{language === "en" ? "My process" : "Ma méthode"}</span>
          </p>
          <div>
            <h2 id="methode-title">
              {text.title[0]} <span className="pr-hl">{text.title[1]}</span>
            </h2>
            <p>{text.intro}</p>
          </div>
        </div>

        <ol className="pr-cards">
          {text.steps.map((step, i) => {
            const Icon = ICONS[i];
            const [num, name] = step.label.split(" · ");
            return (
              <li
                key={i}
                className={`pr-card pr-reveal tone-${TONES[i]}`}
                style={{ "--d": `${i * 110}ms` } as React.CSSProperties}
              >
                <span className="pr-num">{num}</span>
                <h3>{step.title}</h3>
                <div className="pr-cloud">
                  {step.tags.map((tag, j) => {
                    const s = SPOTS[j % SPOTS.length];
                    return (
                      <span
                        key={tag}
                        className="pr-chip"
                        style={
                          { "--x": `${s.x}%`, "--y": `${s.y}%`, "--r": `${s.r}deg` } as React.CSSProperties
                        }
                      >
                        {tag}
                      </span>
                    );
                  })}
                  <span className="pr-chip pr-chip-main">
                    <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
                    {name}
                  </span>
                </div>
                <p>{step.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
