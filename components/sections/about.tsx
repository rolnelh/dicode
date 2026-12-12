"use client";
// La section « À propos », sobre :
// 1. une rangée de photos, d'abord éparpillées, qui viennent s'aligner au défilement ;
// 2. une grande phrase dont les mots s'allument un à un au défilement ;
// 3. « Réserver un appel » et l'ebook ;
// 4. une ligne avec la personne : photo, nom, rôle, réseaux et une flèche vers le contact.
// Les styles sont dans app/styles/about.css
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { BrandIcon, type BrandName } from "@/components/ui/brand-icon";
import { site } from "@/lib/site";
import { EbookButton } from "@/components/ebook-button";

// Les photos de la rangée, et d'où chacune part avant de s'aligner
// (dx, dy : décalage de départ, en % de sa propre taille).
const photos = [
  { src: "/images/fiacre/carte.jpg", w: 848, h: 636, dx: 260, dy: 150 },
  { src: "/images/baobab-accueil.webp", w: 1333, h: 899, dx: 150, dy: -30 },
  { src: "/images/dieudonne-photo.webp", w: 1239, h: 1280, dx: 40, dy: 120, person: true },
  { src: "/images/mefolio-tablette.webp", w: 1280, h: 962, dx: 10, dy: -60 },
  { src: "/images/lexpo-hero.jpg", w: 1165, h: 747, dx: -30, dy: 70 },
];

// Mes réseaux sociaux (icônes dans public/icons).
const socials: { name: BrandName; label: string; href: string }[] = [
  { name: "linkedin", label: "LinkedIn", href: site.linkedin },
  { name: "github", label: "GitHub", href: site.github },
  { name: "dribbble", label: "Dribbble", href: site.dribbble },
  { name: "threads", label: "Threads", href: site.threads },
];

export function About() {
  const { language } = useLanguage();
  const en = language === "en";
  const root = useRef<HTMLElement>(null);

  const statement = en
    ? "Front-End web developer in Cotonou, I design and build clear, fast and reliable websites that help your business grow."
    : "Développeur web Front-End à Cotonou, je conçois et développe des sites clairs, rapides et fiables, qui font grandir votre activité.";
  const words = statement.split(" ");

  // Deux avancées au défilement, de 0 à 1 :
  // --p pour les photos qui s'alignent, --q pour les mots qui s'allument.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1");
      el.style.setProperty("--q", "1");
      return;
    }
    const text = el.querySelector<HTMLElement>(".ab-statement");
    let frame = 0;
    const clamp = (n: number) => Math.min(Math.max(n, 0), 1);
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top;
      el.style.setProperty("--p", clamp((vh * 0.95 - top) / (vh * 0.75)).toFixed(3));
      if (text) {
        const t = text.getBoundingClientRect().top;
        el.style.setProperty("--q", clamp((vh * 0.85 - t) / (vh * 0.5)).toFixed(3));
      }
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
    <section id="a-propos" ref={root} className="ab section-anchor" aria-labelledby="a-propos-title">
      <div className="wrap">
        <ul className="ab-photos" aria-hidden="true">
          {photos.map((photo) => (
            <li key={photo.src} style={{ "--dx": `${photo.dx}%`, "--dy": `${photo.dy}%` } as CSSProperties}>
              <Image src={photo.src} alt="" width={photo.w} height={photo.h} sizes="(max-width: 700px) 30vw, 220px" />
            </li>
          ))}
        </ul>

        <div className="ab-main">
          <h2 id="a-propos-title" className="ab-statement">
            {words.map((word, i) => (
              <span key={i} style={{ "--w": (i / words.length).toFixed(3) } as CSSProperties}>
                {word}{" "}
              </span>
            ))}
          </h2>

          <p className="ab-bio">
            {en
              ? "I build showcase websites, landing pages and SaaS interfaces with Next.js, React, TypeScript and Laravel, whether you’re starting from scratch, redesigning or finishing a project started with AI."
              : "Je réalise des sites vitrines, des landing pages et des interfaces SaaS avec Next.js, React, TypeScript et Laravel, que vous partiez de zéro, repensiez l’existant ou finalisiez un projet commencé avec l’IA."}
          </p>

          <div className="ab-actions">
            <a href={site.booking} target="_blank" rel="noopener noreferrer" className="ab-call">
              {en ? "Book a call" : "Réserver un appel"}
            </a>
            <EbookButton className="ab-ebook" />
          </div>
        </div>

        {/* La personne, sur une ligne */}
        <div className="ab-person">
          <Image src="/images/dieudonne-avatar.webp" alt="Dieudonné Houndagnon" width={96} height={96} />
          <div className="ab-who">
            <strong>Dieudonné Houndagnon</strong>
            <span>{en ? "Front-End web developer · UI/UX" : "Développeur web Front-End · UI/UX"}</span>
          </div>
          <ul className="ab-socials" aria-label={en ? "My social networks" : "Mes réseaux sociaux"}>
            {socials.map((social) => (
              <li key={social.name}>
                <a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}>
                  <BrandIcon name={social.name} />
                </a>
              </li>
            ))}
          </ul>
          <Link href="/contact" className="ab-go" aria-label={en ? "Contact me" : "Me contacter"}>
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
