"use client";
// La section "Projets" : un grand titre au trait, puis une grille de grandes cartes,
// deux par ligne. Chaque carte montre la mise en scène du projet en plein cadre,
// son nom et sa catégorie en haut à gauche, et un bouton flèche rond en haut à droite.
// Au survol, un panneau léger montre la description et un bouton vers le site.
// Les projets eux-mêmes sont dans lib/content.ts
// Les styles sont dans app/styles/projects.css
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectMockup } from "@/components/projects/project-mockup";
import { projects, type Project } from "@/lib/content";
import { useLanguage } from "@/components/language-provider";
import { getLocalizedProject } from "@/lib/localized-content";

// Utilisé par la page de détail d'un projet (app/projets/[slug]).
export function ProjectImage({ project }: { project: Project }) {
  return <ProjectMockup project={project} />;
}

// Les visuels des cartes : de préférence un mockup complet (écran, tablette…)
// pour que le projet reste lisible en entier. "position" recadre si besoin,
// "dark" passe le texte en blanc sur les visuels sombres.
const showcase: Record<
  string,
  { src: string; position?: string; dark?: boolean; bg: string; title?: { fr: string; en: string } }
> = {
  baobab: { src: "/images/baobab-mockup-4x3.webp", bg: "#868262", dark: true },
  mefolio: { src: "/images/mefolio-macbook.webp", bg: "#f7f7f7" },
  lexpo: { src: "/images/lexpo.png", bg: "#faf0e5" },
  gozem: { src: "/images/gozem-sections-mosaic.png", bg: "#f5f5f6" },
  "fiacre-studio": {
    src: "/images/fiacre/presentation.webp",
    position: "center top",
    bg: "#d6cfcf",
    title: { fr: "Studio de photographie", en: "Photography studio" },
  },
  "baobab-app": { src: "/images/baobab-app/parcours.webp", bg: "#edeff1" },
};

// L'ordre d'affichage sur l'accueil (les projets non listés suivent).
const homeOrder = ["baobab", "mefolio", "lexpo", "gozem", "fiacre-studio", "baobab-app"];
// Les projets qui ne s'affichent pas sur l'accueil.
const hidden = ["dicode-portfolio", "quebec-signature"];
const rank = (slug: string) => {
  const i = homeOrder.indexOf(slug);
  return i === -1 ? homeOrder.length : i;
};

export function Projects() {
  const { language } = useLanguage();
  const en = language === "en";
  const list = projects
    .filter((project) => !hidden.includes(project.slug))
    .sort((a, b) => rank(a.slug) - rank(b.slug))
    .map((project) => getLocalizedProject(project, language));
  return (
    <section id="projets" className="pj section-anchor" aria-labelledby="projets-title">
      <div className="wrap">
        <h2 id="projets-title" className="pj-big">
          {en ? "Projects" : "Projets"}
        </h2>

        <ul className="pj-grid">
          {list.map((project) => {
            const look = showcase[project.slug];
            const name = look?.title ? look.title[language] : project.name;
            // Le site en ligne s'il existe, sinon la page du projet.
            const live = project.url && project.url.startsWith("http") ? project.url : null;
            return (
              <li
                key={project.slug}
                className={`pj-card${look?.dark ? " is-dark" : ""}${look ? "" : " is-shot"}`}
                style={{ background: look?.bg }}
              >
                <Link href={`/projets/${project.slug}`} className="pj-link">
                  <span className="pj-media">
                  <Image
                    src={look?.src ?? project.cover ?? project.image}
                    alt={`${name} — ${project.category}`}
                    fill
                    sizes="(max-width: 760px) 92vw, 46vw"
                    style={{ objectPosition: look?.position }}
                  />
                  </span>
                  <div className="pj-text">
                    <h3>{name}</h3>
                    <span>{project.category}</span>
                  </div>
                  <span className="pj-go" aria-hidden="true">
                    <ArrowUpRight size={20} />
                  </span>
                </Link>
                {/* Au survol : la description et un bouton vers le site */}
                <div className="pj-hover">
                  <p>{project.summary}</p>
                  {live ? (
                    <a href={live} target="_blank" rel="noopener noreferrer" className="pj-visit">
                      {en ? "Visit the website" : "Voir le site"} <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  ) : (
                    <Link href={`/projets/${project.slug}`} className="pj-visit">
                      {en ? "View the project" : "Voir le projet"} <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
