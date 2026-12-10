"use client";
// La section "Projets récents" : une grande grille, deux projets par ligne.
// Au défilement, les lignes s'empilent les unes sur les autres.
// Chaque carte est un seul lien : le grand visuel (étiquettes en haut à droite,
// flèche en bas à droite, voile + « Découvrir » au survol), puis le titre.
// Les projets eux-mêmes sont dans lib/content.ts
// Les styles sont dans app/styles/projects.css
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { ProjectMockup } from "@/components/projects/project-mockup";
import { projects, type Project } from "@/lib/content";
import { useLanguage } from "@/components/language-provider";
import { copy, getLocalizedProject } from "@/lib/localized-content";

// Utilisé par la page de détail d'un projet (app/projets/[slug]).
export function ProjectImage({ project }: { project: Project }) {
  return <ProjectMockup project={project} />;
}

// Les visuels des cartes : de préférence un mockup complet (écran, tablette…)
// pour que le projet reste lisible en entier. "position" recadre si besoin.
const showcase: Record<string, { src: string; position?: string }> = {
  baobab: { src: "/images/baobab-mockup.webp" },
  "dicode-portfolio": { src: "/images/dicode-macbook-presentation.png" },
  mefolio: { src: "/images/mefolio-tablette.webp" },
  "baobab-app": { src: "/images/baobab-app/parcours.webp" },
  lexpo: { src: "/images/lexpo.png" },
  gozem: { src: "/images/gozem-sections-mosaic.png" },
  "fiacre-studio": { src: "/images/fiacre/maquette-complete.jpg", position: "center top" },
};

// L'ordre d'affichage sur l'accueil (les projets non listés suivent).
const homeOrder = ["baobab", "fiacre-studio", "dicode-portfolio", "mefolio", "baobab-app", "lexpo", "gozem"];
const rank = (slug: string) => {
  const i = homeOrder.indexOf(slug);
  return i === -1 ? homeOrder.length : i;
};

export function Projects() {
  const { language } = useLanguage();
  const text = copy[language].projects;
  const list = [...projects]
    .sort((a, b) => rank(a.slug) - rank(b.slug))
    .map((project) => getLocalizedProject(project, language));

  const grid = useRef<HTMLUListElement>(null);

  // Empilement au défilement : chaque ligne reste collée en haut (CSS sticky)
  // pendant que la suivante glisse par-dessus. Ici, on mesure à quel point
  // chaque carte est recouverte (--p, de 0 à 1) pour la réduire légèrement.
  useEffect(() => {
    const list = grid.current;
    if (!list || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = Array.from(list.children) as HTMLElement[];
    let frame = 0;
    const update = () => {
      frame = 0;
      const cols = getComputedStyle(list).gridTemplateColumns.split(" ").length;
      items.forEach((item, i) => {
        const next = items[i + cols];
        if (!next) return item.style.setProperty("--p", "0");
        const r = item.getBoundingClientRect();
        const covered = (r.bottom - next.getBoundingClientRect().top) / r.height;
        item.style.setProperty("--p", Math.min(Math.max(covered, 0), 1).toFixed(3));
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="projets" className="pj section-anchor">
      <div className="wrap">
        <div className="pj-head">
          <h2>{text.title}</h2>
          <p>{text.hand}</p>
        </div>

        <ul className="pj-grid" ref={grid}>
          {list.map((project, i) => (
            // --row : la ligne sur ordinateur (2 par ligne), --n : la position sur mobile.
            <li key={project.slug} style={{ "--row": Math.floor(i / 2), "--n": i } as CSSProperties}>
              <Link href={`/projets/${project.slug}`} className="pj-card">
                <div className="pj-media">
                  <Image
                    src={showcase[project.slug]?.src ?? project.cover ?? project.image}
                    alt={`${project.name} — ${project.category}`}
                    width={1200}
                    height={900}
                    sizes="(max-width: 760px) 92vw, 580px"
                    priority={i < 2}
                    style={{ objectPosition: showcase[project.slug]?.position }}
                  />
                  {/* Le voile et « Découvrir », visibles au survol */}
                  <span className="pj-veil" aria-hidden="true">
                    <span>
                      {text.discover} <ArrowUpRight size={16} />
                    </span>
                  </span>
                  {/* Les étiquettes, dans l'encoche du haut */}
                  <ul className="pj-tags" aria-hidden="true">
                    {project.tags.slice(0, 2).map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  {/* La flèche, dans l'encoche du bas */}
                  <span className="pj-go" aria-hidden="true">
                    <span>
                      <ArrowUpRight size={20} />
                    </span>
                  </span>
                </div>
                <div className="pj-meta">
                  <h3>{project.name}</h3>
                  <p>{project.category}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <Link href="/contact" className="pj-cta">
          {text.question} {text.talk.replace(" ↗", "")} <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  );
}
