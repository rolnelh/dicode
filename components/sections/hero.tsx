"use client";
// La section d'accueil (hero) : un grand titre en blocs (un bloc à contour, des blocs noirs),
// des étiquettes de clients posées autour, puis un court texte et deux boutons.
// Les styles sont dans app/styles/hero.css
import Link from "next/link";
import {
  Accessibility,
  ArrowUpRight,
  CalendarCheck,
  Gauge,
  LayoutDashboard,
  SearchCheck,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Logo } from "@/components/ui/logo";
import { site } from "@/lib/site";

// Les étiquettes autour du titre : ce que j'apporte sur chaque site.
const tags = [
  { fr: "Interfaces SaaS", en: "SaaS interfaces", icon: LayoutDashboard, tone: "lime", pos: "tl" },
  { fr: "Sur mesure", en: "Custom-built", icon: Sparkles, tone: "pink", pos: "tr" },
  { fr: "Accessibilité", en: "Accessibility", icon: Accessibility, tone: "blue", pos: "bl" },
  { fr: "Performances", en: "Performance", icon: Gauge, tone: "cream", pos: "br" },
  { fr: "SEO", en: "SEO", icon: SearchCheck, tone: "lavender", pos: "bm" },
];

export function Hero() {
  const { language } = useLanguage();
  const en = language === "en";

  return (
    <section className="hx">
      <div className="hx-inner wrap">
        <ul className="hx-tags" aria-label={en ? "What every website includes" : "Ce que chaque site inclut"}>
          {tags.map((t) => (
            <li key={t.fr} className={`hx-tag is-${t.pos} tone-${t.tone}`}>
              <span className="hx-tag-avatar">
                <t.icon size={15} strokeWidth={2} />
              </span>
              <span className="hx-tag-label">{en ? t.en : t.fr}</span>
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
