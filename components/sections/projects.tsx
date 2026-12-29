"use client";
// La section "Projets" : un grand titre au trait, puis une grille de cartes, deux par ligne.
// Chaque carte : l'image du projet en haut (avec un bouton flèche rond),
// puis le titre et la description en dessous.
// Les projets eux-mêmes sont dans lib/content.ts
// Les styles sont dans app/styles/projects.css
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectMockup } from "@/components/projects/project-mockup";
import { projects, type Project } from "@/lib/content";
import { useLanguage } from "@/components/language-provider";
import { showcase } from "@/lib/project-showcase";
import { getLocalizedProject } from "@/lib/localized-content";

// Utilisé par la page de détail d'un projet (app/projets/[slug]).
export function ProjectImage({ project }: { project: Project }) {
  return <ProjectMockup project={project} />;
}

// Les visuels des cartes : de préférence un mockup complet (écran, tablette…)
// pour que le projet reste lisible en entier. "position" recadre si besoin,
// "dark" passe le texte en blanc sur les visuels sombres.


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
            return (
              <li key={project.slug} className="pj-card">
                <Link href={`/projets/${project.slug}`} className="pj-link">
                  <span className={`pj-media${look ? "" : " is-shot"}`} style={{ background: look?.bg }}>
                    <Image
                      src={look?.src ?? project.cover ?? project.image}
                      alt={`${name} — ${project.category}`}
                      fill
                      sizes="(max-width: 760px) 92vw, 46vw"
                      style={{ objectPosition: look?.position }}
                    />
                    <span className="pj-go" aria-hidden="true">
                      <ArrowUpRight size={20} />
                    </span>
                  </span>
                  <span className="pj-text">
                    <h3>{name}</h3>
                    <span>{project.summary}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
