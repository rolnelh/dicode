"use client";
// La section "Projets récents" : une rangée horizontale de grands visuels.
// Sur ordinateur, la rangée défile de côté pendant qu'on fait défiler la page
// (la section reste épinglée). Sur mobile, ou sans animation, elle défile au doigt.
// Chaque carte : le visuel (une bulle citron suit la souris au survol),
// puis « Nom — catégorie » et les étiquettes. La dernière carte, citron, mène au contact.
// Les projets eux-mêmes sont dans lib/content.ts
// Les styles sont dans app/styles/projects.css
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type PointerEvent } from "react";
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

// Défilement vertical nécessaire pour 1 px de défilement horizontal (< 1 : plus rapide).
const SPEED = 0.7;

// L'ordre d'affichage sur l'accueil (les projets non listés suivent).
const homeOrder = ["baobab", "fiacre-studio", "dicode-portfolio", "mefolio", "baobab-app", "lexpo", "gozem"];
const rank = (slug: string) => {
  const i = homeOrder.indexOf(slug);
  return i === -1 ? homeOrder.length : i;
};

export function Projects() {
  const { language } = useLanguage();
  const text = copy[language].projects;
  const en = language === "en";
  const list = [...projects]
    .sort((a, b) => rank(a.slug) - rank(b.slug))
    .map((project) => getLocalizedProject(project, language));

  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);

  // Défilement horizontal piloté par le défilement vertical.
  useEffect(() => {
    const section = root.current;
    const box = pin.current;
    const row = track.current;
    if (!section || !box || !row) return;
    const wide = window.matchMedia("(min-width: 761px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let distance = 0;
    let frame = 0;

    const update = () => {
      frame = 0;
      if (!section.classList.contains("is-pinned")) return;
      const progress = Math.min(Math.max(-box.getBoundingClientRect().top / Math.max(distance * SPEED, 1), 0), 1);
      row.style.transform = `translate3d(${(-progress * distance).toFixed(1)}px, 0, 0)`;
      section.style.setProperty("--progress", progress.toFixed(3));
    };
    const measure = () => {
      const pinned = wide.matches && !reduce.matches;
      section.classList.toggle("is-pinned", pinned);
      if (!pinned) {
        box.style.height = "";
        row.style.transform = "";
        return;
      }
      // Distance à parcourir : jusqu'à ce que la dernière carte arrive au bord droit (marge comprise).
      const last = row.lastElementChild as HTMLElement | null;
      const gutter = parseFloat(getComputedStyle(row).paddingLeft) || 0;
      distance = last ? Math.max(last.offsetLeft + last.offsetWidth + gutter - row.clientWidth, 0) : 0;
      box.style.height = `${window.innerHeight + distance * SPEED}px`;
      update();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    wide.addEventListener("change", measure);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      wide.removeEventListener("change", measure);
    };
  }, []);

  // La bulle citron suit la souris sur le visuel.
  const follow = (event: PointerEvent<HTMLElement>) => {
    const r = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - r.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - r.top}px`);
  };

  return (
    <section id="projets" ref={root} className="pj section-anchor" aria-labelledby="projets-title">
      <div className="pj-pin" ref={pin}>
        <div className="pj-sticky">
          <div className="pj-head wrap">
            <h2 id="projets-title">{text.title}</h2>
            <p>{text.hand}</p>
          </div>

          <ul className="pj-track" ref={track}>
            {list.map((project, i) => (
              <li key={project.slug} className="pj-item">
                <Link href={`/projets/${project.slug}`} className="pj-card">
                  <div className="pj-media" onPointerMove={follow}>
                    <Image
                      src={showcase[project.slug]?.src ?? project.cover ?? project.image}
                      alt={`${project.name} — ${project.category}`}
                      width={1400}
                      height={875}
                      sizes="(max-width: 760px) 86vw, 56vw"
                      priority={i < 2}
                      style={{ objectPosition: showcase[project.slug]?.position }}
                    />
                    <span className="pj-bubble" aria-hidden="true">
                      <ArrowUpRight size={22} />
                    </span>
                  </div>
                  <h3>
                    {project.name} <span>— {project.category}</span>
                  </h3>
                  <p>{project.tags.join(" · ")}</p>
                </Link>
              </li>
            ))}
            {/* La dernière carte : vers le contact */}
            <li className="pj-item pj-more">
              <Link href="/contact" className="pj-card">
                <div className="pj-media">
                  <strong>{en ? "Still curious?" : "Encore curieux ?"}</strong>
                  <span>
                    {text.question} {text.talk.replace(" ↗", "")} <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </li>
          </ul>

          <div className="pj-progress wrap" aria-hidden="true">
            <span />
          </div>
        </div>
      </div>
    </section>
  );
}
