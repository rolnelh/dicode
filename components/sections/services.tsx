"use client";
// La section « Services » : un titre, puis une grille de cartes claires (2 par ligne).
// Chaque carte a une image à gauche, un titre dont un mot est en italique,
// un texte, des étiquettes, et un petit badge numéroté logé dans une encoche en haut à droite.
// Les cartes apparaissent une à une au défilement ; l'image zoome légèrement au survol.
// Les textes sont dans lib/content.ts (FR) et lib/localized-content.ts (EN).
// Les styles sont dans app/styles/services.css
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { copy, getLocalizedServices } from "@/lib/localized-content";
import { useLanguage } from "@/components/language-provider";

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
    const targets = el.querySelectorAll(".sv-reveal");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      targets.forEach((t) => t.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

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
          {services.map((service, i) => (
            <li
              key={service.title}
              className="sv-card sv-reveal"
              style={{ "--d": `${(i % 2) * 90}ms` } as React.CSSProperties}
            >
              <span className="sv-badge">
                <b>{String(i + 1).padStart(2, "0")}</b>
                {service.label}
              </span>
              <div className="sv-media">
                <Image src={service.image} alt={service.imageAlt} fill sizes="(max-width: 760px) 40vw, 180px" />
              </div>
              <div className="sv-body">
                <h3>
                  <Title title={service.title} accent={service.accent} />
                </h3>
                <p>{service.text}</p>
                <ul className="sv-tags" aria-label={language === "en" ? "Includes" : "Comprend"}>
                  {service.tags.split(" · ").map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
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
