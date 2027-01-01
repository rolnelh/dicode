"use client";
// La page détail d'un projet :
//   1. Pourquoi ce projet : le texte à gauche (+ petite image), une grande image à droite.
//   (étude de cas) les repères et le point de départ
//   2. Comment je l'ai conçu : un carrousel d'étapes, chacune avec une image.
//   (étude de cas) l'identité visuelle, puis la vidéo s'il y en a une
//   (étude de cas) le résultat et l'avis du client
// Les parties « étude de cas » n'apparaissent que si le projet en a une (lib/case-studies.ts).
// Les textes viennent de lib/content.ts (description) et lib/project-craft.ts (étapes).
// Les styles sont dans app/styles/project-detail.css
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Lightbulb, PenTool, Sparkles } from "lucide-react";
import type { Project } from "@/lib/content";
import { projectCraft } from "@/lib/project-craft";
import { useLanguage } from "@/components/language-provider";
import { copy, getLocalizedProject } from "@/lib/localized-content";
import { caseStudies } from "@/lib/case-studies";
import {
  CaseStudyChapters,
  CaseStudyIdentity,
  CaseStudyIntro,
  CaseStudyResults,
  CaseStudySides,
  CaseStudyTour,
} from "@/components/projects/project-case-study";

export function ProjectDetail({ project }: { project: Project }) {
  const { language } = useLanguage();
  const en = language === "en";
  const text = copy[language].projects;
  const p = getLocalizedProject(project, language);

  // Toutes les images du projet, sans doublon (et sans le logo .svg).
  // On écarte les captures de page entière très hautes : affichées en entier, elles seraient minuscules.
  const isTooTall = (width: number, height: number) => height > width * 2;
  const allImages = [
    p.cover,
    isTooTall(p.imageWidth, p.imageHeight) ? undefined : p.image,
    ...(p.gallery ?? [])
      .filter((view) => !isTooTall(view.imageWidth, view.imageHeight))
      .map((view) => view.image),
  ];
  const images = allImages.filter(
    (src, i): src is string => !!src && !src.endsWith(".svg") && allImages.indexOf(src) === i,
  );
  const bigImage = images[0];
  const smallImage = images[1] ?? images[0];

  // Les étapes : les 3 "choix de conception" du projet.
  const steps = projectCraft[p.slug]?.copy[language].design ?? [];
  const [current, setCurrent] = useState(0);
  const goTo = (index: number) => setCurrent((index + steps.length) % steps.length);
  const step = steps[current];
  // Chaque étape prend une image différente (on reboucle si il y en a moins que d'étapes).
  const stepImage = images[(current + 1) % images.length];

  return (
    <article className="pd">
      {/* ===== 1. Pourquoi ce projet ===== */}
      <section className="pd-card wrap">
        <Link href="/#projets" className="pd-back">
          {text.back}
        </Link>

        <div className="pd-intro">
          <div className="pd-intro-text">
            <p className="pd-category">{p.category}</p>
            <h1>{p.name}</h1>
            <p className="pd-lead">{p.summary}</p>
            <p className="pd-description">{p.description}</p>

            <div className="pd-actions">
              {p.url && (
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="pd-button">
                  {en ? "Visit the website" : "Voir le site"} <ArrowUpRight size={16} />
                </a>
              )}
              <ul className="pd-tags">
                {p.tags.slice(0, 3).map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>

            <div className="pd-small-image">
              <Image src={smallImage} alt="" width={600} height={400} sizes="240px" />
            </div>
          </div>

          <div className="pd-big-image">
            <Image
              src={bigImage}
              alt={p.imageAlt}
              width={1200}
              height={900}
              priority
              sizes="(max-width: 800px) 100vw, 560px"
            />
          </div>
        </div>
      </section>

      {/* Étude de cas : les repères et le point de départ */}
      <CaseStudyIntro slug={p.slug} language={language} />

      {/* Étude de cas racontée en chapitres : elle remplace le carrousel des étapes */}
      <CaseStudyChapters slug={p.slug} language={language} />

      {/* Étude de cas avec le parcours et la mosaïque de captures : elle remplace aussi le carrousel */}
      <CaseStudyTour slug={p.slug} language={language} />

      {/* Étude de cas en deux côtés (l'artisan, le visiteur) : elle remplace aussi le carrousel */}
      <CaseStudySides slug={p.slug} language={language} />

      {/* ===== 2. Comment je l'ai conçu ===== */}
      {step &&
        !caseStudies[p.slug]?.chapters &&
        !caseStudies[p.slug]?.tour &&
        !caseStudies[p.slug]?.sides && (
          <section className="pd-steps wrap">
            <h2>
              {en ? "How I built it, in " : "Comment je l’ai conçu, en "}
              {steps.length} {en ? "steps" : "étapes"}
            </h2>

            <div className="pd-step">
              <div className="pd-step-text" key={step.title}>
                <span className="pd-step-number">0{current + 1}</span>
                {/* Une icône par étape pour remplir la carte : l'idée, la conception, la finition */}
                <span className="pd-step-icon" aria-hidden="true">
                  {(() => {
                    const StepIcon = [Lightbulb, PenTool, Sparkles][current % 3];
                    return <StepIcon size={52} strokeWidth={1.4} />;
                  })()}
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
              <div className="pd-step-image">
                <Image
                  src={stepImage}
                  alt=""
                  width={1200}
                  height={800}
                  sizes="(max-width: 800px) 100vw, 700px"
                />
              </div>
            </div>

            <div className="pd-steps-bottom">
              <div className="pd-nav">
                <button
                  type="button"
                  onClick={() => goTo(current - 1)}
                  aria-label={en ? "Previous step" : "Étape précédente"}
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  className="dark"
                  onClick={() => goTo(current + 1)}
                  aria-label={en ? "Next step" : "Étape suivante"}
                >
                  <ArrowRight size={16} />
                </button>
              </div>
              {!caseStudies[p.slug] && (
                <Link href="/contact" className="pd-contact">
                  {text.contact}
                </Link>
              )}
            </div>
          </section>
        )}

      {/* Étude de cas : l'identité visuelle */}
      <CaseStudyIdentity slug={p.slug} language={language} />

      {/* Vidéo de présentation, si le projet en a une */}
      {p.video && (
        <figure className="project-video wrap">
          <video
            controls
            muted
            playsInline
            preload="metadata"
            poster={p.video.poster}
            width={p.video.width}
            height={p.video.height}
          >
            <source src={p.video.src} type="video/mp4" />
          </video>
          <figcaption>{en ? p.video.captionEn : p.video.caption}</figcaption>
        </figure>
      )}

      {/* Étude de cas : le résultat et l'avis du client */}
      <CaseStudyResults slug={p.slug} language={language} />

      {/* Petite précision honnête si le projet en a une (maquette, refonte non officielle…) */}
      {p.note && <p className="pd-note wrap">{p.note}</p>}
    </article>
  );
}
