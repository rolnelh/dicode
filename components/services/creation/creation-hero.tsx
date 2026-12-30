// Page Création, section 1 : le hero.
// Un grand titre en blocs, des étiquettes posées autour, puis un texte et deux boutons.
// Styles : app/styles/block-hero.css (classes .hx-…)
import {
  Accessibility,
  ArrowUpRight,
  CalendarCheck,
  Gauge,
  LayoutDashboard,
  SearchCheck,
} from "lucide-react";
import { site } from "@/lib/site";
import { Logo } from "@/components/ui/logo";

// Les étiquettes autour du titre.
// tone = la couleur de fond, pos = la place autour du titre (tl = en haut à gauche, tr = en haut à droite,
// bl = en bas à gauche, br = en bas à droite, bm = en bas au milieu). icon = null : pas d'icône.
const TAGS = [
  { label: "Interfaces SaaS", icon: LayoutDashboard, tone: "lime", pos: "tl" },
  { label: "App web sur mesure", icon: null, tone: "pink", pos: "tr" },
  { label: "Accessibilité", icon: Accessibility, tone: "blue", pos: "bl" },
  { label: "Performances", icon: Gauge, tone: "cream", pos: "br" },
  { label: "SEO", icon: SearchCheck, tone: "lavender", pos: "bm" },
];

type Props = {
  /** Phrase lue par Google au début du titre, mais cachée à l'écran */
  eyebrow: string;
  /** Le texte sous le titre */
  lead: string;
};

export function CreationHero({ eyebrow, lead }: Props) {
  return (
    <section className="hx">
      <div className="hx-inner wrap">
        <ul className="hx-tags" aria-label="Ce que chaque site inclut">
          {TAGS.map((tag) => {
            // Les classes de l'étiquette : sa place, sa couleur, et « no-icon » s'il n'y a pas d'icône
            let className = `hx-tag is-${tag.pos} tone-${tag.tone}`;
            if (!tag.icon) className += " no-icon";
            const Icon = tag.icon;

            return (
              <li key={tag.label} className={className}>
                {Icon && (
                  <span className="hx-tag-avatar">
                    <Icon size={15} strokeWidth={2} aria-hidden="true" />
                  </span>
                )}
                <span className="hx-tag-label">{tag.label}</span>
              </li>
            );
          })}
        </ul>

        <h1>
          {/* Lu par Google (les mots-clés du titre), invisible à l'écran */}
          <span className="sr-only">{eyebrow} : </span>
          {/* Les {" "} ajoutent l'espace entre les blocs dans le texte lu par Google.
              À l'écran, ils ne changent rien : les blocs sont rangés en flex/grid. */}
          <span className="hx-line">
            <span className="hx-block is-outline">Des sites web</span>{" "}
            <span className="hx-block is-dark">à l’image</span>
          </span>{" "}
          <span className="hx-line">
            <span className="hx-block is-dark">de votre activité.</span>
            <span className="hx-badge" aria-hidden="true">
              <Logo variant="mark" strokeWidth={14} />
            </span>
          </span>
        </h1>

        <div className="hx-bottom">
          <p>{lead}</p>
          <div className="hx-actions">
            <a href={site.booking} target="_blank" rel="noopener noreferrer" className="hx-btn is-main">
              <CalendarCheck size={17} strokeWidth={2} aria-hidden="true" />
              Réserver un appel gratuit
            </a>
            <a href="#spg-projets" className="hx-btn is-alt">
              Voir mes réalisations <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
