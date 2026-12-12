"use client";
// La section « Services », sur fond sombre :
// 1. un grand titre centré, devant une sculpture d'anneaux chromés qui tourne en 3D ;
// 2. au défilement, la sculpture reste en fond (sticky) et le titre s'efface ;
// 3. les services passent par-dessus, en cartes translucides et floutées
//    (numéro, titre, texte à droite), qui apparaissent une à une.
// Les textes sont dans lib/localized-content.ts et lib/content.ts.
// Les styles sont dans app/styles/services.css
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { copy, getLocalizedServices } from "@/lib/localized-content";
import { useLanguage } from "@/components/language-provider";

const RINGS = 5; // nombre d'anneaux de la sculpture

export function Services() {
  const { language } = useLanguage();
  const text = copy[language].services;
  const services = getLocalizedServices(language);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Les éléments marqués .sx-reveal apparaissent quand ils entrent à l'écran.
    const targets = el.querySelectorAll(".sx-reveal");
    if (reduce || !("IntersectionObserver" in window)) {
      targets.forEach((t) => t.classList.add("is-in"));
    } else {
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("is-in");
              io.unobserve(e.target);
            }
          }),
        { rootMargin: "0px 0px -12% 0px" },
      );
      targets.forEach((t) => io.observe(t));
      // Le titre s'efface à mesure qu'on descend dans la section (--fade, de 0 à 1).
      let frame = 0;
      const update = () => {
        frame = 0;
        const top = el.getBoundingClientRect().top;
        const fade = Math.min(Math.max(-top / (window.innerHeight * 0.6), 0), 1);
        el.style.setProperty("--fade", fade.toFixed(3));
      };
      const onScroll = () => {
        if (!frame) frame = requestAnimationFrame(update);
      };
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => {
        io.disconnect();
        cancelAnimationFrame(frame);
        window.removeEventListener("scroll", onScroll);
      };
    }
  }, []);

  return (
    <section id="services" ref={root} className="sx section-anchor" aria-labelledby="services-title">
      {/* La sculpture, collée en fond pendant toute la section */}
      <div className="sx-stage" aria-hidden="true">
        <div className="sx-orb">
          <div className="sx-orb-spin">
            {Array.from({ length: RINGS }, (_, i) => (
              <span key={i} style={{ "--i": i } as React.CSSProperties} />
            ))}
          </div>
        </div>
      </div>

      <div className="sx-intro wrap">
        <p className="sx-eyebrow sx-reveal">{text.eyebrow}</p>
        <h2 id="services-title" className="sx-reveal">
          {text.title[0]} <br />
          {text.title[1]}
        </h2>
      </div>

      <div className="wrap">
        <ul className="sx-list">
          {services.map((service, i) => (
            <li key={service.title} className="sx-reveal">
              <span className="sx-num">{String(i + 1).padStart(2, "0")}</span>
              <div className="sx-name">
                <h3>{service.title}</h3>
                <span className="sx-tags">{service.tags}</span>
              </div>
              <p>{service.text}</p>
            </li>
          ))}
        </ul>

        <div className="sx-foot sx-reveal">
          <p>{text.intro}</p>
          <Link href="/contact" className="sx-cta">
            {text.contact.replace(" ↗", "")} <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
