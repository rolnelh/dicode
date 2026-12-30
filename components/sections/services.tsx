"use client";
// La section « Services » : un titre, puis une grille de cartes claires (2 par ligne).
// Chaque carte a une icône à gauche, un titre dont un mot est en italique,
// un texte, des étiquettes, et un petit badge numéroté logé dans une encoche en haut à droite.
// Les cartes apparaissent une à une au défilement ; l'icône se soulève légèrement au survol.
// Les textes sont dans lib/content.ts (FR) et lib/localized-content.ts (EN).
// Les styles sont dans app/styles/services.css
import Link from "next/link";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { copy, getLocalizedServices } from "@/lib/localized-content";
import { useLanguage } from "@/components/language-provider";

// Une icône par service, dans l'ordre de lib/content.ts (public/images/services).
const ICONS = [
  "/images/services/creation.png",
  "/images/services/refonte.png",
  "/images/services/reprise.png",
  "/images/services/seo.png",
];

// La page détaillée de chaque service, quand elle existe (lib/service-pages.ts).
// Le titre de la carte devient un lien, et toute la carte est cliquable : bon pour le maillage interne.
const PAGES: (string | null)[] = ["/services/creation-site-web", null, "/services/reprise-site-ia", null];

// Met en italique le mot « accent » à l'intérieur du titre.
// Exemple : title = "Création de sites", accent = "sites" → Création de <em>sites</em>
function Title({ title, accent }: { title: string; accent: string }) {
  const position = title.indexOf(accent);
  if (position === -1) return <>{title}</>; // le mot n'est pas dans le titre

  const before = title.slice(0, position);
  const after = title.slice(position + accent.length);
  return (
    <>
      {before}
      <em>{accent}</em>
      {after}
    </>
  );
}

export function Services() {
  const { language } = useLanguage();
  const text = copy[language].services;
  const services = getLocalizedServices(language);
  const root = useRef<HTMLElement>(null);

  // Fait apparaître les cartes une à une quand elles arrivent à l'écran.
  // Principe : la classe « is-in » rend un élément visible (voir services.css).
  useEffect(() => {
    const section = root.current;
    if (!section) return;

    // Les éléments pas encore apparus (on relance ce code quand la langue change)
    const hidden = section.querySelectorAll(".sv-reveal:not(.is-in)");

    // Si le visiteur préfère moins d'animations, on affiche tout de suite.
    const lessMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (lessMotion) {
      hidden.forEach((element) => element.classList.add("is-in"));
      return;
    }

    // L'observateur nous prévient quand un élément entre dans l'écran.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Visible, ou déjà dépassé (page rechargée plus bas) : on l'affiche.
          const alreadyPassed = entry.boundingClientRect.top < 0;
          if (entry.isIntersecting || alreadyPassed) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        }
      },
      // Déclenche un peu avant que l'élément atteigne le bas de l'écran
      { rootMargin: "0px 0px -10% 0px" },
    );
    hidden.forEach((element) => observer.observe(element));

    // Quand la section disparaît, on arrête l'observateur.
    return () => observer.disconnect();
  }, [language]);

  return (
    <section id="services" ref={root} className="sv section-anchor" aria-labelledby="services-title">
      <div className="wrap">
        <div className="sv-head sv-reveal">
          <p className="sv-eyebrow">{text.eyebrow}</p>
          <h2 id="services-title">
            {text.title[0]} <em>{text.title[1]}</em>
          </h2>
        </div>

        <ul className="sv-grid">
          {services.map((service, i) => {
            const page = PAGES[i];
            const number = String(i + 1).padStart(2, "0"); // 1 → « 01 »
            const className = page ? "sv-card sv-reveal has-page" : "sv-card sv-reveal";
            // Petit décalage d'apparition : la 2e carte de chaque ligne arrive 90 ms après la 1re
            const delay = { "--d": `${(i % 2) * 90}ms` } as React.CSSProperties;

            return (
              <li key={i} className={className} style={delay}>
                <span className="sv-badge">
                  <b>{number}</b>
                  {service.label}
                </span>
                <div className="sv-media" aria-hidden="true">
                  <Image src={ICONS[i]} alt="" width={256} height={256} />
                </div>
                <div className="sv-body">
                  <h3>
                    {page ? (
                      <Link href={page} className="sv-title-link">
                        <Title title={service.title} accent={service.accent} />
                      </Link>
                    ) : (
                      <Title title={service.title} accent={service.accent} />
                    )}
                  </h3>
                  <p>{service.text}</p>
                  {/* Les étiquettes sont écrites « A · B · C » dans les textes */}
                  <ul className="sv-tags" aria-label={language === "en" ? "Includes" : "Comprend"}>
                    {service.tags.split(" · ").map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  {page && (
                    <span className="sv-more" aria-hidden="true">
                      {language === "en" ? "Learn more" : "En savoir plus"} <ArrowUpRight size={15} />
                    </span>
                  )}
                </div>
              </li>
            );
          })}
        </ul>

        <div className="sv-foot sv-reveal">
          <p>{text.intro}</p>
          <Link href="/contact" className="sv-cta">
            {text.contact.replace(" ↗", "")} <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
