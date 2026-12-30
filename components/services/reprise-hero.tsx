"use client";
// Le hero de la page Reprise : un badge, un grand titre aligné à gauche avec de petites
// pastilles dans la phrase, puis le sous-titre à gauche et, à droite, un champ pour
// envoyer le lien de son projet (ouvre WhatsApp avec le message déjà écrit).
import { useState } from "react";
import { ArrowDown, Check, Rocket } from "lucide-react";
import type { ServicePage } from "@/lib/service-pages";
import { site } from "@/lib/site";

export function RepriseHero({ page }: { page: ServicePage }) {
  const [link, setLink] = useState("");

  function send(e: React.FormEvent) {
    e.preventDefault();
    const text = `Bonjour Dieudonné, j’aimerais un audit de mon projet créé avec l’IA${link ? ` : ${link.trim()}` : "."}`;
    window.open(`${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <header className="rp-hero wrap">
      <span className="rp-badge">
        <span className="rp-badge-dot" aria-hidden="true" />
        {page.eyebrow}
      </span>

      <h1>
        Votre projet créé avec l’IA bloque à{" "}
        <span className="rp-chip is-progress">
          80&nbsp;%
          <span className="rp-chip-bar" aria-hidden="true">
            <span />
          </span>
        </span>
        {"\u00a0"}? Je le <mark>finalise</mark>{" "}
        <span className="rp-chip is-icon" aria-hidden="true">
          <Check size={22} strokeWidth={2.4} />
        </span>{" "}
        et le mets en ligne{" "}
        <span className="rp-chip is-icon is-dark" aria-hidden="true">
          <Rocket size={20} strokeWidth={2} />
        </span>
        .
      </h1>

      <div className="rp-bottom">
        <p>{page.lead}</p>

        <div className="rp-cta">
          <form className="rp-form" onSubmit={send}>
            <label htmlFor="rp-link" className="sr-only">
              Le lien de votre projet
            </label>
            <input
              id="rp-link"
              type="text"
              inputMode="url"
              placeholder="Lien de votre projet"
              value={link}
              onChange={(e) => setLink(e.target.value)}
            />
            <button type="submit">Demander un audit de mon projet</button>
          </form>
          <div className="rp-meta">
            <a href="#rp-etapes">
              Voir les 5 étapes d’intervention <ArrowDown size={14} aria-hidden="true" />
            </a>
            <span>Intervention sous 48h · Sans tout recommencer de zéro · React, Next.js &amp; Supabase</span>
          </div>
        </div>
      </div>
    </header>
  );
}
