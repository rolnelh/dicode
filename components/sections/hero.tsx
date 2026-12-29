"use client";
// La section d'accueil (hero) : un grand titre en blocs (un bloc à contour, des blocs noirs),
// des étiquettes de clients posées autour, puis un court texte et deux boutons.
// Les styles sont dans app/styles/hero.css
import Link from "next/link";
import { ArrowUpRight, CalendarCheck } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Logo } from "@/components/ui/logo";
import { site } from "@/lib/site";

// Les étiquettes autour du titre : des clients et projets réels.
const tags = [
  { label: "Jean-Claude · Suisse", initials: "JC", tone: "lime", pos: "tl" },
  { label: "Fiacre Studio", initials: "FS", tone: "pink", pos: "tr" },
  { label: "Baobab", initials: "BB", tone: "blue", pos: "bl" },
  { label: "Lexpo", initials: "LX", tone: "cream", pos: "br" },
];

export function Hero() {
  const { language } = useLanguage();
  const en = language === "en";

  return (
    <section className="hx">
      <div className="hx-inner wrap">
        <ul className="hx-tags" aria-hidden="true">
          {tags.map((t) => (
            <li key={t.label} className={`hx-tag is-${t.pos} tone-${t.tone}`}>
              <span className="hx-tag-avatar">{t.initials}</span>
              <span className="hx-tag-label">{t.label}</span>
            </li>
          ))}
        </ul>

        <h1>
          <span className="hx-eyebrow">
            {en ? "Freelance web developer in Cotonou, Benin" : "Développeur web freelance à Cotonou, Bénin"}
          </span>
          <span className="hx-line">
            <span className="hx-block is-outline">{en ? "Websites" : "Des sites"}</span>
            <span className="hx-block is-dark">{en ? "built" : "pensés"}</span>
          </span>
          <span className="hx-line">
            <span className="hx-block is-dark">{en ? "for your clients." : "pour vos clients."}</span>
            <span className="hx-badge" aria-hidden="true">
              <Logo variant="mark" strokeWidth={14} />
            </span>
          </span>
        </h1>

        <div className="hx-bottom">
          <p>
            {en
              ? "From mockup to launch, I handle everything: a website that’s simple to use, easy to trust and built to turn visitors into clients."
              : "De la maquette à la mise en ligne, je m’occupe de tout : un site simple à utiliser, qui inspire confiance et qui transforme vos visiteurs en clients."}
          </p>
          <div className="hx-actions">
            <a href={site.booking} target="_blank" rel="noopener noreferrer" className="hx-btn is-main">
              <CalendarCheck size={17} strokeWidth={2} aria-hidden="true" />
              {en ? "Book a call" : "Réserver un appel"}
            </a>
            <Link href="/#projets" className="hx-btn is-alt">
              {en ? "Recent projects" : "Projets récents"} <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
