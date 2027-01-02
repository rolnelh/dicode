"use client";
// La section « Ce qu’on dit de mon travail » : un grand titre, puis l'avis choisi
// (guillemets, texte, pastille noire avec le nom) et un bouton « suivant » qui fait défiler les avis
// en boucle. Données : lib/testimonials.ts
// Styles : app/styles/testimonials.css
import Image from "next/image";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { testimonials, type Testimonial } from "@/lib/testimonials";

function Avatar({ t, size }: { t: Testimonial; size: number }) {
  return t.photo ? (
    <Image src={t.photo} alt="" width={size} height={size} className="ts-avatar" />
  ) : (
    <span className="ts-avatar ts-initials" aria-hidden="true">
      {t.initials}
    </span>
  );
}

export function Testimonials() {
  const { language } = useLanguage();
  const en = language === "en";
  const [active, setActive] = useState(0);
  const t = testimonials[active];
  if (!t) return null;

  return (
    <section id="avis" className="ts section-anchor" aria-labelledby="avis-title">
      <div className="wrap" aria-live="polite">
        <h2 id="avis-title">{en ? "What people say about my work" : "Ce qu’on dit de mon travail"}</h2>

        <figure className="ts-body">
          <span className="ts-quote" aria-hidden="true">
            “
          </span>
          <div>
            {t.rating ? (
              <div className="ts-stars" role="img" aria-label={en ? `${t.rating} out of 5` : `${t.rating} sur 5`}>
                {Array.from({ length: 5 }, (_, i) => (
                  <Star
                    key={i}
                    size={17}
                    fill={i < (t.rating ?? 0) ? "currentColor" : "none"}
                    aria-hidden="true"
                  />
                ))}
              </div>
            ) : null}
            <blockquote lang={t.lang} key={active} className={t.text.length < 90 ? "is-short" : undefined}>
              <p>{t.text}</p>
            </blockquote>
            {en && t.lang === "fr" && <p className="ts-note">Original review in French.</p>}
            {t.site && (
              <a href={t.site.url} target="_blank" rel="noopener noreferrer" className="ts-site">
                {en ? "See the website" : "Voir le site"} : {t.site.label}{" "}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}

            <figcaption className="ts-people">
              <span className="ts-pill">
                <Avatar t={t} size={38} />
                <span>
                  <strong>{t.name}</strong>
                  <span>{t.role[language]}</span>
                </span>
              </span>
              {/* Un seul bouton : l'avis suivant, puis retour au premier après le dernier */}
              {testimonials.length > 1 && (
                <button
                  type="button"
                  className="ts-next"
                  onClick={() => setActive((active + 1) % testimonials.length)}
                  aria-label={en ? "Next review" : "Avis suivant"}
                >
                  <ArrowRight size={20} aria-hidden="true" />
                </button>
              )}
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
