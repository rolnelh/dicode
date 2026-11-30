"use client";
// La section « Comment se passe votre projet ? » : trois étapes en quinconce,
// chaque icône dans un cercle cerclé de citron, reliées par un pointillé
// qui se dessine au défilement.
// Les textes sont dans lib/localized-content.ts (process).
// Les styles sont dans app/styles/process.css
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/components/language-provider";
import { copy } from "@/lib/localized-content";

// Les icônes des étapes (public/images/process, voir ATTRIBUTION.md).
const stepIcons = ["/images/process/idee.png", "/images/process/conception.png", "/images/process/lancement.png"];

export function Process() {
  const root = useRef<HTMLElement>(null);
  const { language } = useLanguage();
  const text = copy[language].process;

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    // Le pointillé se dessine, les cercles apparaissent un par un, puis les icônes flottent.
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(el);
      const wrap = q(".pr-wrap")[0];
      gsap.fromTo(
        q(".pr-line"),
        { clipPath: "inset(0% 100% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          ease: "none",
          scrollTrigger: { trigger: wrap, start: "top 75%", end: "top 30%", scrub: true },
        },
      );
      gsap.from(q(".pr-step"), {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "expo.out",
        scrollTrigger: { trigger: wrap, start: "top 80%" },
      });
      gsap.from(q(".pr-ring"), {
        scale: 0.4,
        duration: 1,
        stagger: 0.2,
        ease: "back.out(2.2)",
        scrollTrigger: { trigger: wrap, start: "top 80%" },
      });
      q(".pr-ring img").forEach((img, i) => {
        gsap.to(img, { y: -6, rotate: i % 2 ? 4 : -4, duration: 2 + i * 0.3, ease: "sine.inOut", repeat: -1, yoyo: true });
      });
    }, el);
    return () => ctx.revert();
  }, [language]);

  return (
    <section ref={root} className="pr section-anchor" id="methode">
      <div className="wrap">
        <div className="pr-head">
          <h2>
            {text.title[0]} <span className="pr-hl">{text.title[1]}</span>
          </h2>
          <p>{text.intro}</p>
        </div>

        <div className="pr-wrap">
          <svg className="pr-line" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
            <path d="M155 48 C 300 48 360 148 500 148 S 700 48 845 48" />
          </svg>
          <ol className="pr-steps">
            {text.steps.map((step, i) => (
              <li key={step.title} className="pr-step">
                <span className="pr-ring">
                  <Image src={stepIcons[i]} alt="" width={64} height={64} />
                </span>
                <span className="pr-label">{step.label}</span>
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
