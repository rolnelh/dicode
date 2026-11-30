"use client";
// La section d'accueil (hero). Elle parle au visiteur, pas de moi :
// à qui je m'adresse et ce que je lui apporte. Texte aligné à gauche,
// un seul bouton (même style que celui de la nav).
// Les styles sont dans app/styles/hero.css
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { useLanguage } from "@/components/language-provider";
import { Logo } from "@/components/ui/logo";

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const { language } = useLanguage();
  const en = language === "en";

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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
    <section ref={root} className="hero-v3">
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

        {/* Le nouveau bouton : même style que celui de la nav */}
        <div className="hero-v3-actions">
          <Link href="/contact" className="hero-v3-cta">
            {en ? "Start a project" : "Démarrer un projet"} <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
