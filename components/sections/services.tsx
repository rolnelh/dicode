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
// La page « Création de site web » n'est pas encore prête : elle est sur la branche claude/page-creation-site.
const PAGES: (string | null)[] = [null, null, null, null];

// Met en italique le mot « accent » à l'intérieur du titre.
function Title({ title, accent }: { title: string; accent: string }) {
  const at = title.indexOf(accent);
  if (at < 0) return <>{title}</>;
  return (
    <>
      {title.slice(0, at)}
      <em>{accent}</em>
      {title.slice(at + accent.length)}
    </>
  );
}

export function Services() {
  const { language } = useLanguage();
  const text = copy[language].services;
  const services = getLocalizedServices(language);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    // Quand la langue change, on surveille aussi les éléments pas encore apparus.
    const targets = el.querySelectorAll(".sv-reveal:not(.is-in)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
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
            return (
            <li
              key={i}
              className={`sv-card sv-reveal${PAGES[i] ? " has-page" : ""}`}
              style={{ "--d": `${(i % 2) * 90}ms` } as React.CSSProperties}
            >
              <span className="sv-badge">
                <b>{String(i + 1).padStart(2, "0")}</b>
                {service.label}
              </span>
              <div className="sv-media" aria-hidden="true">
                <Image src={ICONS[i]} alt="" width={256} height={256} />
              </div>
              <div className="sv-body">
                <h3>
                  {PAGES[i] ? (
                    <Link href={PAGES[i]} className="sv-title-link">
                      <Title title={service.title} accent={service.accent} />
                    </Link>
                  ) : (
                    <Title title={service.title} accent={service.accent} />
                  )}
                </h3>
                <p>{service.text}</p>
                <ul className="sv-tags" aria-label={language === "en" ? "Includes" : "Comprend"}>
                  {service.tags.split(" · ").map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                {PAGES[i] && (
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
