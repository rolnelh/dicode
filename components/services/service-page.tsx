// La mise en page d'une page de service : tout le texte est rendu côté serveur
// pour que Google le lise en entier. Contenu : lib/service-pages.ts
// Styles : app/styles/service-page.css
import Image from "next/image";
import Link from "next/link";
import {
  Accessibility,
  ArrowUpRight,
  CalendarCheck,
  Gauge,
  LayoutDashboard,
  LifeBuoy,
  MessagesSquare,
  MessageCircle,
  Palette,
  PenTool,
  PhoneCall,
  Rocket,
  Code2,
  SearchCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import type { ServicePage } from "@/lib/service-pages";
import { projects } from "@/lib/content";
import { showcase } from "@/lib/project-showcase";
import { site } from "@/lib/site";
import { Flag } from "@/components/ui/flags";
import { Logo } from "@/components/ui/logo";
import { LighthouseScores } from "@/components/services/lighthouse-scores";

// L'icône de chaque élément de « Ce qui est inclus ».
const INCLUDED_ICONS = {
  palette: Palette,
  phone: Smartphone,
  search: SearchCheck,
  gauge: Gauge,
  message: MessageCircle,
  support: LifeBuoy,
};

// Les étiquettes autour du titre du hero.
const HERO_TAGS = [
  { label: "Interfaces SaaS", icon: LayoutDashboard, tone: "lime", pos: "tl" },
  { label: "Sur mesure", icon: Sparkles, tone: "pink", pos: "tr" },
  { label: "Accessibilité", icon: Accessibility, tone: "blue", pos: "bl" },
  { label: "Performances", icon: Gauge, tone: "cream", pos: "br" },
  { label: "SEO", icon: SearchCheck, tone: "lavender", pos: "bm" },
];

// L'icône de chaque étape, dans l'ordre.
const STEP_ICONS = [PhoneCall, PenTool, Code2, Rocket];

// Surligne en vert citron les mots choisis du titre.
function Highlighted({ text, words }: { text: string; words: string[] }) {
  if (!words.length) return <>{text}</>;
  const parts = text.split(new RegExp(`(${words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`));
  return <>{parts.map((part, i) => (words.includes(part) ? <mark key={i}>{part}</mark> : part))}</>;
}

// Met en gras les passages entourés de **…**.
function Rich({ text }: { text: string }) {
  return <>{text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))}</>;
}

export function ServicePageView({ page }: { page: ServicePage }) {
  const shown = page.projects
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is (typeof projects)[number] => Boolean(p));

  return (
    <article className="spg">
      {/* 1. Le hero : un grand titre en blocs, des étiquettes autour, un texte et deux boutons */}
      <section className="hx">
        <div className="hx-inner wrap">
          <ul className="hx-tags" aria-label="Ce que chaque site inclut">
            {HERO_TAGS.map((t) => (
              <li key={t.label} className={`hx-tag is-${t.pos} tone-${t.tone}`}>
                <span className="hx-tag-avatar">
                  <t.icon size={15} strokeWidth={2} aria-hidden="true" />
                </span>
                <span className="hx-tag-label">{t.label}</span>
              </li>
            ))}
          </ul>

          <h1>
            <span className="hx-eyebrow">{page.eyebrow}</span>
            <span className="hx-line">
              <span className="hx-block is-outline">Des sites</span>
              <span className="hx-block is-dark">pensés</span>
            </span>
            <span className="hx-line">
              <span className="hx-block is-dark">pour vos clients.</span>
              <span className="hx-badge" aria-hidden="true">
                <Logo variant="mark" strokeWidth={14} />
              </span>
            </span>
          </h1>

          <div className="hx-bottom">
            <p>{page.lead}</p>
            <div className="hx-actions">
              <a href={site.booking} target="_blank" rel="noopener noreferrer" className="hx-btn is-main">
                <CalendarCheck size={17} strokeWidth={2} aria-hidden="true" />
                Réserver un appel gratuit
              </a>
              <a href="#spg-projets" className="hx-btn is-alt">
                Voir mes réalisations <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* L'auteur et la présentation : une vraie personne derrière la page */}
      <div className="spg-hero">
        <div className="spg-author">
          <Image src="/images/dieudonne-avatar.webp" alt="Dieudonné Houndagnon" width={64} height={64} />
          <div>
            <strong>Dieudonné Houndagnon</strong>
            <span>Développeur web freelance · Dicode</span>
          </div>
        </div>
        <p className="spg-intro">
          <Rich text={page.intro} />
        </p>
      </div>

      {/* Les chiffres */}
      <ul className="spg-stats wrap" aria-label="En quelques chiffres">
        {page.stats.map((stat) => (
          <li key={stat.value} className={stat.flags ? "has-flags" : undefined}>
            <strong>{stat.value}</strong>
            {stat.flags ? (
              <span className="spg-flags">
                {stat.flags.map((code) => (
                  <Flag key={code} code={code} />
                ))}
              </span>
            ) : (
              <span>{stat.label}</span>
            )}
          </li>
        ))}
      </ul>

      {/* 3. Ce qui est inclus */}
      <section className="spg-block spg-included-block wrap" aria-labelledby="spg-inclus">
        <h2 id="spg-inclus">
          Ce qui est inclus
          <br />
          dans <em>votre site</em>
        </h2>
        <ul className="spg-included">
          {page.included.map((item, i) => {
            const Icon = INCLUDED_ICONS[item.icon];
            return (
              <li key={item.title} className={`tone-${i % 6}`}>
                <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                <h3>
                  {item.title}
                  <span>{item.sub}</span>
                </h3>
              </li>
            );
          })}
        </ul>
        {/* Le bandeau sous les cartes : une phrase et deux boutons */}
        <div className="spg-band">
          <p>Votre site, pensé pour votre activité, du premier croquis à la mise en ligne.</p>
          <div className="spg-band-actions">
            <a href={site.booking} target="_blank" rel="noopener noreferrer" className="spg-band-main">
              Réserver un appel
              <span aria-hidden="true">
                <ArrowUpRight size={14} />
              </span>
            </a>
            <a href="#spg-projets" className="spg-band-alt">
              Voir mes réalisations
              <span aria-hidden="true">
                <ArrowUpRight size={14} />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* 4. Les étapes */}
      <section className="spg-block spg-flow-block wrap" aria-labelledby="spg-etapes">
        <span className="spg-flow-tag">Ma méthode</span>
        <div className="spg-flow-head">
          <h2 id="spg-etapes">Comment se passe la création de votre site</h2>
          <p>Quatre étapes, du premier appel à la mise en ligne. Vous savez toujours où en est votre projet.</p>
        </div>
        {/* Les étapes en zigzag, reliées par des flèches en pointillés */}
        <ol className="spg-flow">
          {page.steps.map((step, i) => {
            const Icon = STEP_ICONS[i] ?? Rocket;
            return (
              <li key={step.title} className={i === 0 || i === 3 ? "is-lime" : undefined}>
                <span className="spg-flow-pill" aria-hidden="true">
                  {step.tag}
                </span>
                <div className="spg-flow-body">
                  <h3>
                    <span className="spg-flow-icon" aria-hidden="true">
                      <Icon size={19} strokeWidth={1.7} />
                    </span>
                    <span>
                      {i + 1} {step.title}
                    </span>
                  </h3>
                  <p>{step.text}</p>
                </div>
                {i < page.steps.length - 1 && <span className="spg-flow-link" aria-hidden="true" />}
              </li>
            );
          })}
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

      {/* 6. Les questions fréquentes : un titre centré, une carte de contact à gauche,
          les questions à droite (la première est ouverte). */}
      {/* Les scores Lighthouse de la page */}
      <LighthouseScores />

      <section className="spg-block spg-faq-block wrap" aria-labelledby="spg-faq">
        <div className="spg-faq-head">
          <h2 id="spg-faq">Questions fréquentes</h2>
          <p>Les réponses aux questions qu’on me pose le plus souvent avant de lancer un site.</p>
        </div>
        <div className="spg-faq-layout">
          <aside className="spg-faq-card">
            <span className="spg-faq-card-icon" aria-hidden="true">
              <MessagesSquare size={30} strokeWidth={1.6} />
            </span>
            <h3>Votre question n’est pas dans la liste ?</h3>
            <p>Écrivez-moi directement : je vous réponds en général dans la journée.</p>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="spg-faq-card-btn">
              Écrire sur WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </aside>
          <div className="spg-faq">
            {page.faq.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>
                  <h3>{f.q}</h3>
                  <span className="spg-faq-sign" aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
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
