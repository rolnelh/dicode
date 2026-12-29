"use client";
// La section « Ce que disent mes clients » : un grand titre, puis l'avis choisi
// (guillemets, texte, pastille noire avec le nom) et les autres clients en petits ronds.
// Cliquer sur un rond affiche son avis. Données : lib/testimonials.ts
// Styles : app/styles/testimonials.css
import Image from "next/image";
import { useState } from "react";
import { Star } from "lucide-react";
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
      <div className="wrap">
        <h2 id="avis-title">{en ? "What my clients say" : "Ce que disent mes clients"}</h2>

        <figure className="ts-body">
          <span className="ts-quote" aria-hidden="true">
            “
          </span>
          <div>
            <div className="ts-stars" aria-label={en ? `${t.rating} out of 5` : `${t.rating} sur 5`}>
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} size={17} fill={i < t.rating ? "currentColor" : "none"} aria-hidden="true" />
              ))}
            </div>
            <blockquote lang={t.lang} key={active}>
              <p>{t.text}</p>
            </blockquote>
            {en && t.lang === "fr" && <p className="ts-note">Original review in French.</p>}

            <figcaption className="ts-people">
              <span className="ts-pill">
                <Avatar t={t} size={48} />
                <span>
                  <strong>{t.name}</strong>
                  <span>{t.role[language]}</span>
                </span>
              </span>
              {/* Les autres clients : un clic affiche leur avis */}
              {testimonials.map((other, i) =>
                i === active ? null : (
                  <button
                    key={other.name}
                    type="button"
                    className="ts-other"
                    onClick={() => setActive(i)}
                    aria-label={en ? `Show ${other.name}'s review` : `Voir l’avis de ${other.name}`}
                  >
                    <Avatar t={other} size={48} />
                  </button>
                ),
              )}
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
