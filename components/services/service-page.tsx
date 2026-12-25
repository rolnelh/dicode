// La mise en page d'une page de service : tout le texte est rendu côté serveur
// pour que Google le lise en entier. Contenu : lib/service-pages.ts
// Styles : app/styles/service-page.css
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarCheck, Check, ChevronDown } from "lucide-react";
import type { ServicePage } from "@/lib/service-pages";
import { projects } from "@/lib/content";
import { showcase } from "@/lib/project-showcase";
import { site } from "@/lib/site";

// Met en italique le mot « accent » à l'intérieur du titre.
function Title({ title, accent }: { title: string; accent: string }) {
  const at = title.indexOf(accent);
  if (at < 0) return <>{title}</>;
  return (
    <>
      {title.slice(0, at)}
      <em>{accent}</em>
      {title.slice(at + accent.length)}
    </>
  );
}

export function ServicePageView({ page }: { page: ServicePage }) {
  const shown = page.projects
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is (typeof projects)[number] => Boolean(p));

  return (
    <article className="spg">
      {/* 1. Le titre et l'appel à l'action */}
      <header className="spg-hero wrap">
        <nav className="spg-crumbs" aria-label="Fil d’Ariane">
          <Link href="/">Accueil</Link> <span aria-hidden="true">/</span> <Link href="/#services">Services</Link>
        </nav>
        <p className="spg-eyebrow">
          <span aria-hidden="true" /> {page.eyebrow}
        </p>
        <h1>
          <Title title={page.title} accent={page.accent} />
        </h1>
        <p className="spg-intro">{page.intro}</p>
        <div className="spg-actions">
          <a href={site.booking} target="_blank" rel="noopener noreferrer" className="spg-btn spg-btn-lime">
            <CalendarCheck size={17} aria-hidden="true" /> Réserver un appel gratuit
          </a>
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="spg-btn spg-btn-light">
            Écrire sur WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </header>

      {/* 2. Pour qui */}
      <section className="spg-block wrap" aria-labelledby="spg-pour-qui">
        <h2 id="spg-pour-qui">Pour qui est ce service ?</h2>
        <ul className="spg-grid spg-grid-3">
          {page.audience.map((a) => (
            <li key={a.title} className="spg-card">
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Ce qui est inclus */}
      <section className="spg-block wrap" aria-labelledby="spg-inclus">
        <h2 id="spg-inclus">Ce qui est inclus dans votre site</h2>
        <ul className="spg-grid spg-grid-3">
          {page.included.map((item) => (
            <li key={item.title} className="spg-card spg-card-check">
              <span className="spg-check" aria-hidden="true">
                <Check size={16} strokeWidth={2.4} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. Les étapes */}
      <section className="spg-block wrap" aria-labelledby="spg-etapes">
        <h2 id="spg-etapes">Comment se passe la création de votre site</h2>
        <ol className="spg-steps">
          {page.steps.map((step, i) => (
            <li key={step.title}>
              <span className="spg-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 5. Des projets réalisés */}
      <section className="spg-block wrap" aria-labelledby="spg-projets">
        <h2 id="spg-projets">Quelques sites que j’ai réalisés</h2>
        <ul className="spg-projects">
          {shown.map((p) => {
            const look = showcase[p.slug];
            return (
              <li key={p.slug}>
                <Link href={`/projets/${p.slug}`}>
                  <span className="spg-project-media" style={{ background: look?.bg }}>
                    <Image
                      src={look?.src ?? p.cover ?? p.image}
                      alt={`${look?.title?.fr ?? p.name} — ${p.category}`}
                      fill
                      sizes="(max-width: 760px) 92vw, 45vw"
                      style={{ objectFit: "cover", objectPosition: look?.position ?? "center" }}
                    />
                  </span>
                  <span className="spg-project-text">
                    <strong>{look?.title?.fr ?? p.name}</strong>
                    <span>{p.summary}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* 6. Les questions fréquentes : des volets qui s'ouvrent */}
      <section className="spg-block wrap" aria-labelledby="spg-faq">
        <h2 id="spg-faq">Questions fréquentes</h2>
        <div className="spg-faq">
          {page.faq.map((f) => (
            <details key={f.q}>
              <summary>
                <h3>{f.q}</h3>
                <ChevronDown size={20} aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* 7. L'appel final */}
      <section className="spg-final wrap" aria-labelledby="spg-final">
        <div>
          <h2 id="spg-final">Parlons de votre futur site</h2>
          <p>Un premier appel gratuit pour comprendre votre projet et vous proposer la bonne solution.</p>
        </div>
        <a href={site.booking} target="_blank" rel="noopener noreferrer" className="spg-btn spg-btn-dark">
          <CalendarCheck size={17} aria-hidden="true" /> Réserver un appel
        </a>
      </section>
    </article>
  );
}
