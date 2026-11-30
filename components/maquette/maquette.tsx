"use client";
// Maquette : le site actuel, avec deux nouveautés à valider.
//  1. MqHero : le hero actuel (même fond, même nav), texte aligné à gauche, nouveau bouton.
//  2. MqProcess : les étapes en quinconce, icônes dans des cercles cerclés de citron.
// Charte du site : noir (--ink), citron (--lime), blanc, Poppins.
// Les styles sont dans app/maquette/maquette.css
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Logo } from "@/components/ui/logo";
import { useLanguage } from "@/components/language-provider";
import { copy } from "@/lib/localized-content";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function MqHero() {
  const root = useRef<HTMLElement>(null);
  const { language } = useLanguage();
  const en = language === "en";

  useEffect(() => {
    const el = root.current;
    if (!el || reduced()) return;
    // Le titre, le texte puis le bouton apparaissent l'un après l'autre, du flou au net.
    const ctx = gsap.context(() => {
      gsap.from(el.querySelectorAll(".hero-v3-inner > *"), {
        y: 24,
        opacity: 0,
        filter: "blur(8px)",
        duration: 1.2,
        stagger: 0.15,
        ease: "power4.out",
        clearProps: "filter",
      });
    }, el);
    return () => ctx.revert();
  }, [language]);

  return (
    <section ref={root} className="hero-v3 mq-hero">
      <div className="hero-v3-inner wrap">
        <h1>
          {en ? "I help " : "J’aide les "}
          <span className="hero-v3-icon" aria-hidden="true">
            <Logo variant="mark" strokeWidth={14} />
          </span>{" "}
          <mark>{en ? "startups and entrepreneurs" : "startups et entrepreneurs"}</mark>{" "}
          {en
            ? "design, redesign and grow their digital products"
            : "à concevoir, refondre et faire évoluer leurs produits numériques"}
        </h1>

        <p className="hero-v3-subtitle">
          {en
            ? "From the first mockup to the live product: clear interfaces your users understand, built on solid code that’s ready to grow."
            : "De la première maquette au produit en ligne : des interfaces claires que vos utilisateurs comprennent, sur un code solide, prêt à évoluer."}
        </p>

        {/* Le nouveau bouton : blanc, entouré d'un liseré citron lumineux qui tourne */}
        <div className="hero-v3-actions">
          <Link href="/contact" className="mq-btn-glow">
            <span>
              {en ? "Start a project" : "Démarrer un projet"} <ArrowUpRight size={16} />
            </span>
          </Link>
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
