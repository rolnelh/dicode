// Les parties « étude de cas » de la page d'un projet, quand le projet en a une (lib/case-studies.ts) :
//   CaseStudyIntro    : la bande de repères (client, rôle, outils…) et le point de départ
//   CaseStudyIdentity : l'identité visuelle (couleurs, polices) et la maquette complète
//   CaseStudyResults  : l'avant / après (pour une refonte), ce que le site apporte, puis l'avis du client
// Les couleurs et les polices viennent de lib/project-craft.ts.
// Styles : app/styles/project-detail.css (classes .cs-…)
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowUpRight, Briefcase, Check, Quote, Target, Upload, UserPlus } from "lucide-react";
import type { Language } from "@/components/language-provider";
import { caseStudies } from "@/lib/case-studies";
import { projectCraft } from "@/lib/project-craft";
import { testimonials } from "@/lib/testimonials";

type Props = { slug: string; language: Language };

// 1. Les repères, puis le point de départ et les objectifs
export function CaseStudyIntro({ slug, language }: Props) {
  const study = caseStudies[slug];
  if (!study) return null;
  const text = study.copy[language];
  const en = language === "en";

  return (
    <>
      <dl className="cs-facts wrap">
        {text.facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            {fact.tools ? (
              // Les outils : le logo officiel puis le nom
              <dd className="cs-tools">
                {fact.tools.map((tool) => (
                  <span key={tool.icon}>
                    <Image src={`/icons/${tool.icon}.svg`} alt="" width={16} height={16} />
                    {tool.name}
                  </span>
                ))}
              </dd>
            ) : (
              <dd>{fact.value}</dd>
            )}
          </div>
        ))}
      </dl>

      <section className="cs-context wrap" aria-labelledby="cs-context-title">
        <div>
          <p className="cs-eyebrow">{en ? "Context" : "Contexte"}</p>
          <h2 id="cs-context-title">{en ? "The starting point" : "Le point de départ"}</h2>
          <p>{text.context}</p>
        </div>
        <div className="cs-goals">
          <h3>{en ? "The goals" : "Les objectifs"}</h3>
          <ul>
            {text.goals.map((goal) => (
              <li key={goal}>
                <Check size={16} aria-hidden="true" /> {goal}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

// 1 bis. Le récit en chapitres (par exemple Baobab) : une capture et un texte par chapitre,
// l'image passe à gauche puis à droite, comme les pages d'un livre
export function CaseStudyChapters({ slug, language }: Props) {
  const study = caseStudies[slug];
  if (!study?.chapters) return null;
  const en = language === "en";
  const count = study.chapters.length;

  return (
    <section className="cs-story wrap" aria-labelledby="cs-story-title">
      <p className="cs-eyebrow">{en ? "The reader’s journey" : "Le parcours du lecteur"}</p>
      <h2 id="cs-story-title">
        {en ? `A reading journey, in ${count} chapters` : `Une lecture en ${count} chapitres`}
      </h2>
      <ol className="cs-chapters">
        {study.chapters.map((chapter, index) => (
          <li key={chapter.image.src} className={index % 2 === 1 ? "is-flipped" : undefined}>
            <div className="cs-chapter-text">
              <span className="cs-chapter-number">
                {en ? "Chapter" : "Chapitre"} {index + 1}
              </span>
              <h3>{chapter.title[language]}</h3>
              <p>{chapter.text[language]}</p>
            </div>
            <Image
              src={chapter.image.src}
              alt={chapter.image.alt[language]}
              width={chapter.image.width}
              height={chapter.image.height}
              sizes="(max-width: 860px) 100vw, 700px"
            />
          </li>
        ))}
      </ol>
    </section>
  );
}

// 1 quater. Deux côtés du même projet, en miroir (par exemple L'Expo : l'artisan, puis le visiteur)
export function CaseStudySides({ slug, language }: Props) {
  const sides = caseStudies[slug]?.sides;
  if (!sides) return null;

  return (
    <div className="cs-sides wrap">
      {sides.map((side, index) => (
        <section key={side.eyebrow.fr} className="cs-side" aria-labelledby={`cs-side-${index}`}>
          <div className="cs-side-text">
            <p className="cs-eyebrow">{side.eyebrow[language]}</p>
            <h2 id={`cs-side-${index}`}>{side.title[language]}</h2>
            <ul>
              {side.points.map((point) => (
                <li key={point.title.fr}>
                  <strong>{point.title[language]}</strong>
                  <span>{point.text[language]}</span>
                </li>
              ))}
            </ul>
          </div>
          {/* Une grande capture, et une deuxième posée en décalé par-dessus */}
          <div className="cs-side-shots">
            {side.images.map((shot) => (
              <Image
                key={shot.src}
                src={shot.src}
                alt={shot.alt[language]}
                width={shot.width}
                height={shot.height}
                sizes="(max-width: 860px) 100vw, 640px"
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

// 1 ter. Le parcours de l'utilisateur en étapes courtes, puis une mosaïque de captures (par exemple Mefolio)
const journeyIcons = { user: UserPlus, upload: Upload, target: Target, briefcase: Briefcase };

export function CaseStudyTour({ slug, language }: Props) {
  const study = caseStudies[slug];
  if (!study?.journey && !study?.tour) return null;
  const en = language === "en";

  return (
    <>
      {study.journey && (
        <section className="cs-journey wrap" aria-labelledby="cs-journey-title">
          <p className="cs-eyebrow">{en ? "The journey" : "Le parcours"}</p>
          <h2 id="cs-journey-title">
            {en
              ? `A creator’s journey, in ${study.journey.length} steps`
              : `Le parcours d’un créatif, en ${study.journey.length} étapes`}
          </h2>
          {/* La vraie capture de la plateforme si elle existe, sinon les étapes dessinées avec des icônes */}
          {study.journeyImage ? (
            <Image
              className="cs-journey-shot"
              src={study.journeyImage.src}
              alt={study.journeyImage.alt[language]}
              width={study.journeyImage.width}
              height={study.journeyImage.height}
              sizes="(max-width: 860px) 100vw, 1180px"
            />
          ) : (
            <ol>
              {study.journey.map((step, index) => {
                const StepIcon = journeyIcons[step.icon];
                return (
                  <li key={step.icon}>
                    <span className="cs-journey-icon" aria-hidden="true">
                      <StepIcon size={30} strokeWidth={1.6} />
                    </span>
                    <small>0{index + 1}</small>
                    <h3>{step.title[language]}</h3>
                    <p>{step.text[language]}</p>
                  </li>
                );
              })}
            </ol>
          )}
        </section>
      )}

      {study.tour && (
        <section className="cs-tour wrap" aria-labelledby="cs-tour-title">
          <p className="cs-eyebrow">{en ? "The platform" : "La plateforme"}</p>
          <h2 id="cs-tour-title">{en ? "A tour of the platform" : "Un tour de la plateforme"}</h2>
          <div className="cs-tour-grid">
            {study.tour.map((shot) => (
              <figure key={shot.src} className={shot.wide ? "is-wide" : undefined}>
                <Image
                  src={shot.src}
                  alt={shot.alt[language]}
                  width={shot.width}
                  height={shot.height}
                  sizes={shot.wide ? "(max-width: 860px) 100vw, 1180px" : "(max-width: 860px) 100vw, 580px"}
                />
                <figcaption>{shot.caption[language]}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

// 2. L'identité visuelle : la palette, les polices, puis la maquette complète
export function CaseStudyIdentity({ slug, language }: Props) {
  const study = caseStudies[slug];
  const craft = projectCraft[slug];
  if (!study || !craft) return null;
  const en = language === "en";

  return (
    <section
      className={study.mockup ? "cs-identity wrap" : "cs-identity is-compact wrap"}
      aria-labelledby="cs-identity-title"
    >
      <div className="cs-identity-text">
        <p className="cs-eyebrow">{en ? "Process" : "Processus"}</p>
        <h2 id="cs-identity-title">{en ? "The visual identity" : "L’identité visuelle"}</h2>

        <h3>{en ? "Colours" : "Les couleurs"}</h3>
        <ul className="cs-palette">
          {craft.palette.map((color) => (
            <li key={color.hex}>
              {/* La pastille prend la couleur du projet */}
              <span style={{ "--swatch": color.hex } as CSSProperties} aria-hidden="true" />
              <b>{color.name[language]}</b>
              <small>{color.hex}</small>
            </li>
          ))}
        </ul>

        {/* Les polices : seulement si elles sont connues */}
        {craft.fonts.length > 0 && (
          <>
            <h3>{en ? "Typography" : "Les polices"}</h3>
            <ul className="cs-fonts">
              {craft.fonts.map((font) => (
                <li key={font.name}>
                  <b>{font.name}</b>
                  <small>{font.usage[language]}</small>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      {study.mockup && (
        <figure className="cs-mockup">
          <Image
            src={study.mockup.src}
            alt={
              en
                ? "The full homepage mockup, from the hero to the footer"
                : "La maquette complète de la page d’accueil, du hero au pied de page"
            }
            width={study.mockup.width}
            height={study.mockup.height}
            sizes="(max-width: 800px) 100vw, 560px"
          />
          <figcaption>{en ? "From mockup to website" : "De la maquette au site"}</figcaption>
        </figure>
      )}
    </section>
  );
}

// 3. Le résultat, l'avis du client et l'appel au contact
export function CaseStudyResults({ slug, language }: Props) {
  const study = caseStudies[slug];
  if (!study) return null;
  const text = study.copy[language];
  const en = language === "en";
  const review = testimonials.find((t) => t.name === study.testimonial);
  const compare = study.beforeAfter;
  // Pas de cartes de résultat, seulement la suite du projet (par exemple Baobab)
  const onlyNext = text.results.length === 0 && !compare && Boolean(study.followUp || study.showcase);
  const show = study.showcase;
  const nothingToShow = text.results.length === 0 && !compare && !study.followUp && !show;

  return (
    <section className="cs-results wrap" aria-labelledby={nothingToShow ? undefined : "cs-results-title"}>
      {/* Rien à montrer (ni résultat, ni avant / après, ni suite) : seulement l'appel à me contacter */}
      {nothingToShow ? null : onlyNext && show ? (
        <>
          <p className="cs-eyebrow">{show.eyebrow[language]}</p>
          <h2 id="cs-results-title" className="cs-showcase-statement">
            {show.statement[language]}
          </h2>
        </>
      ) : (
        <>
          <p className="cs-eyebrow">{onlyNext ? (en ? "Next" : "Et ensuite") : en ? "Result" : "Résultat"}</p>
          <h2 id="cs-results-title">
            {compare
              ? en
                ? "Before / after"
                : "Avant / après"
              : onlyNext
                ? en
                  ? "What comes next"
                  : "La suite du projet"
                : en
                  ? "What the website brings"
                  : "Ce que le site apporte"}
          </h2>
        </>
      )}

      {/* Pour une refonte : les deux accueils côte à côte, et un lien vers chaque page entière */}
      {compare && (
        <div className="cs-compare">
          {[
            {
              image: compare.before,
              full: compare.beforeFull,
              label: en ? "Official website" : "Site officiel",
            },
            { image: compare.after, full: compare.afterFull, label: en ? "My redesign" : "Ma refonte" },
          ].map((side, index) => (
            <figure key={side.image.src} className={index === 1 ? "is-after" : undefined}>
              <figcaption>{side.label}</figcaption>
              <Image
                src={side.image.src}
                alt={side.image.alt[language]}
                width={side.image.width}
                height={side.image.height}
                sizes="(max-width: 800px) 100vw, 560px"
              />
              <a href={side.full} target="_blank" rel="noopener noreferrer">
                {en ? "See the full page" : "Voir la page entière"}{" "}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </figure>
          ))}
        </div>
      )}

      {/* Quelques sections du site, deux par ligne */}
      {study.sections && (
        <>
          <h3 className="cs-sections-title">
            {en ? "A few sections of the website" : "Quelques sections du site"}
          </h3>
          <div className="cs-sections">
            {study.sections.map((section) => (
              <figure key={section.src}>
                <Image
                  src={section.src}
                  alt={section.alt[language]}
                  width={section.width}
                  height={section.height}
                  sizes="(max-width: 800px) 100vw, 560px"
                />
                <figcaption>{section.caption[language]}</figcaption>
              </figure>
            ))}
          </div>
        </>
      )}

      {text.results.length > 0 && (
        <ul className="cs-result-cards">
          {text.results.map((result) => (
            <li key={result.title} className={result.image ? "has-image" : undefined}>
              <h3>{result.title}</h3>
              <p>{result.text}</p>
              {result.image && (
                <Image
                  src={result.image.src}
                  alt={result.image.alt}
                  width={result.image.width}
                  height={result.image.height}
                  sizes="(max-width: 800px) 100vw, 400px"
                />
              )}
            </li>
          ))}
        </ul>
      )}

      {/* L'avis du client, recopié tel quel depuis lib/testimonials.ts */}
      {review && (
        <figure className="cs-review">
          <Quote size={26} aria-hidden="true" />
          <blockquote lang={review.lang}>« {review.text} »</blockquote>
          <figcaption>
            <b>{review.name}</b> · {review.role[language]}
          </figcaption>
        </figure>
      )}

      {/* La présentation des maquettes mobiles : phrase forte, points clés, écrans, conclusion */}
      {show && (
        <div className="cs-showcase">
          <dl className="cs-showcase-features">
            {show.features.map((feature) => (
              <div key={feature.title.fr}>
                <dt>{feature.title[language]}</dt>
                <dd>{feature.text[language]}</dd>
              </div>
            ))}
          </dl>

          {/* Les écrans côte à côte, chacun sur une carte en dégradé */}
          <ul className="cs-screens">
            {show.screens.map((screen) => (
              <li key={screen.src}>
                <figure>
                  <div className="cs-screen-card">
                    <Image
                      src={screen.src}
                      alt={screen.alt[language]}
                      width={screen.width}
                      height={screen.height}
                      sizes="(max-width: 860px) 70vw, 280px"
                    />
                  </div>
                  <figcaption>{screen.caption[language]}</figcaption>
                </figure>
              </li>
            ))}
          </ul>

          <div className="cs-showcase-bottom">
            <p>
              <strong>{show.highlight.value}</strong>
              <span>{show.highlight.text[language]}</span>
            </p>
            <Link href={show.href}>
              {en ? "See the app project" : "Voir le projet de l’application"}{" "}
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}

      {/* La suite du projet : une carte cliquable vers le projet lié */}
      {study.followUp && (
        <Link href={study.followUp.href} className="cs-next">
          <div>
            <h3>{study.followUp.title[language]}</h3>
            <p>{study.followUp.text[language]}</p>
            <span>
              {en ? "See the project" : "Voir le projet"} <ArrowUpRight size={14} aria-hidden="true" />
            </span>
          </div>
          <Image
            src={study.followUp.image.src}
            alt={study.followUp.image.alt[language]}
            width={study.followUp.image.width}
            height={study.followUp.image.height}
            sizes="(max-width: 800px) 100vw, 420px"
          />
        </Link>
      )}

      <div className="cs-cta">
        <p>{en ? "A similar project in mind?" : "Un projet similaire en tête ?"}</p>
        <Link href="/contact" className="button">
          {en ? "Let’s talk about your project" : "Parlons de votre projet"}
        </Link>
      </div>
    </section>
  );
}
