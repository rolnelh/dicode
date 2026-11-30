"use client";
// Maquette : le site actuel, avec deux nouveautés à valider.
//  1. MqHero : le hero sombre, titre à gauche, bouton lumineux et bouton en verre dépoli.
//  2. MqProcess : les étapes en quinconce, icônes dans des cercles cerclés de citron.
// Charte du site : noir (--ink), citron (--lime), blanc, Poppins.
// Les styles sont dans app/maquette/maquette.css
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Logo } from "@/components/ui/logo";
import { useLanguage } from "@/components/language-provider";
import { copy } from "@/lib/localized-content";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Le titre, mot par mot. "light" = mots de liaison plus discrets, "lime" = le public visé.
type Word = { t: string; light?: boolean; lime?: boolean };
const titleFr: Word[] = [
  { t: "J’aide", light: true },
  { t: "les", light: true },
  { t: "startups", lime: true },
  { t: "et", lime: true },
  { t: "entrepreneurs", lime: true },
  { t: "à", light: true },
  { t: "concevoir," },
  { t: "refondre" },
  { t: "et", light: true },
  { t: "faire", light: true },
  { t: "évoluer", light: true },
  { t: "leurs", light: true },
  { t: "produits" },
  { t: "numériques" },
];
const titleEn: Word[] = [
  { t: "I", light: true },
  { t: "help", light: true },
  { t: "startups", lime: true },
  { t: "and", lime: true },
  { t: "entrepreneurs", lime: true },
  { t: "design," },
  { t: "redesign" },
  { t: "and", light: true },
  { t: "grow", light: true },
  { t: "their", light: true },
  { t: "digital" },
  { t: "products" },
];

export function MqHero() {
  const root = useRef<HTMLElement>(null);
  const { language } = useLanguage();
  const en = language === "en";
  const title = en ? titleEn : titleFr;

  useEffect(() => {
    const el = root.current;
    if (!el || reduced()) return;
    // Le cadre s'ouvre depuis le centre, le halo se diffuse, puis le texte passe du flou au net.
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(el);
      gsap
        .timeline({ defaults: { ease: "power4.out" } })
        .fromTo(
          q(".mq-hero-card"),
          { clipPath: "inset(18% 22% 18% 22% round 40px)" },
          { clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 1.6, ease: "expo.inOut" },
        )
        .fromTo(q(".mq-hero-glow"), { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 2.4, ease: "power2.out" }, 0.3)
        .from(q(".mq-nav"), { y: -16, opacity: 0, duration: 1 }, 1.1)
        .from(q(".mq-title .mq-w > span"), { yPercent: 100, opacity: 0, filter: "blur(10px)", duration: 1.4, stagger: 0.05 }, 1.0)
        .from(q(".mq-sub"), { y: 18, opacity: 0, filter: "blur(6px)", duration: 1.2 }, "-=1.0")
        .from(q(".mq-hero-actions > *"), { y: 18, opacity: 0, duration: 1, stagger: 0.12 }, "-=0.9")
        .set(q(".mq-title .mq-w > span, .mq-sub"), { clearProps: "filter" });
    }, el);
    return () => ctx.revert();
  }, [language]);

  return (
    <section ref={root} className="mq-hero">
      <div className="mq-hero-card">
        <div className="mq-hero-glow" aria-hidden="true" />

        <nav className="mq-nav">
          <Link href="/" aria-label="Dicode, accueil">
            <Logo className="mq-logo" />
          </Link>
          <Link href="/contact" className="mq-glass mq-nav-cta">
            Contact <ArrowUpRight size={15} />
          </Link>
        </nav>

        <div className="mq-hero-inner">
          <h1 className="mq-title">
            {title.map((w, i) => (
              <span key={i} className={`mq-w${w.light ? " mq-light" : ""}${w.lime ? " mq-lime" : ""}`}>
                <span>{w.t}</span>
              </span>
            ))}
          </h1>
          <p className="mq-sub">
            {en
              ? "From the first mockup to the live product: clear interfaces your users understand, built on solid code that’s ready to grow."
              : "De la première maquette au produit en ligne : des interfaces claires que vos utilisateurs comprennent, sur un code solide, prêt à évoluer."}
          </p>
          <div className="mq-hero-actions">
            <Link href="/contact" className="mq-btn-glow">
              <span>{en ? "Start a project" : "Démarrer un projet"}</span>
            </Link>
            <a href="#projets" className="mq-glass mq-btn-glass">
              {en ? "See my projects" : "Voir mes projets"} <ArrowDown size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// Les icônes des étapes (public/images/process, voir ATTRIBUTION.md).
const stepIcons = ["/images/process/idee.png", "/images/process/conception.png", "/images/process/lancement.png"];

export function MqProcess() {
  const root = useRef<HTMLElement>(null);
  const { language } = useLanguage();
  const text = copy[language].process;

  useEffect(() => {
    const el = root.current;
    if (!el || reduced()) return;
    gsap.registerPlugin(ScrollTrigger);
    // Le pointillé se dessine, les cercles apparaissent un par un, puis les icônes flottent.
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(el);
      const wrap = q(".mq-steps-wrap")[0];
      gsap.fromTo(
        q(".mq-steps-line"),
        { clipPath: "inset(0% 100% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          ease: "none",
          scrollTrigger: { trigger: wrap, start: "top 75%", end: "top 30%", scrub: true },
        },
      );
      gsap.from(q(".mq-step"), {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "expo.out",
        scrollTrigger: { trigger: wrap, start: "top 80%" },
      });
      gsap.from(q(".mq-step-ring"), {
        scale: 0.4,
        duration: 1,
        stagger: 0.2,
        ease: "back.out(2.2)",
        scrollTrigger: { trigger: wrap, start: "top 80%" },
      });
      q(".mq-step-ring img").forEach((img, i) => {
        gsap.to(img, { y: -6, rotate: i % 2 ? 4 : -4, duration: 2 + i * 0.3, ease: "sine.inOut", repeat: -1, yoyo: true });
      });
    }, el);
    return () => ctx.revert();
  }, [language]);

  return (
    <section ref={root} className="mq-process section-anchor" id="methode">
      <div className="wrap">
        <div className="mq-process-head">
          <h2>
            {text.title[0]} <span className="mq-hl">{text.title[1]}</span>
          </h2>
          <p>{text.intro}</p>
        </div>

        <div className="mq-steps-wrap">
          <svg className="mq-steps-line" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
            <path d="M155 48 C 300 48 360 148 500 148 S 700 48 845 48" />
          </svg>
          <ol className="mq-steps">
            {text.steps.map((step, i) => (
              <li key={step.title} className="mq-step">
                <span className="mq-step-ring">
                  <Image src={stepIcons[i]} alt="" width={64} height={64} />
                </span>
                <span className="mq-step-n">{step.label}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
