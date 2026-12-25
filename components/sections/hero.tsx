"use client";
// La section d'accueil (hero). Elle parle au visiteur, pas de moi :
// à qui je m'adresse et ce que je lui apporte, puis des interfaces
// alignées côte à côte comme preuve.
// Les styles sont dans app/styles/hero.css
import Image from "next/image";
import { useLanguage } from "@/components/language-provider";
import Link from "next/link";
import { ArrowUpRight, CalendarCheck } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { site } from "@/lib/site";

// Les interfaces affichées côte à côte sous le titre, de gauche à droite.
const shots = [
  { name: "Baobab", image: "/images/baobab-accueil.webp", width: 1333, height: 899 },
  { name: "Forma", image: "/images/hero/forma.webp", width: 1165, height: 883 },
  { name: "Milka", image: "/images/hero/milka.webp", width: 1280, height: 853 },
  { name: "Essor", image: "/images/hero/essor.webp", width: 1152, height: 800 },
];

export function Hero() {
  const { language } = useLanguage();
  const en = language === "en";

  return (
    <section className="hero-v3">
      <div className="hero-v3-inner wrap">
        <h1>
          {/* Ce que je fais et où : les mots que les clients tapent dans Google */}
          <span className="hero-v3-eyebrow">
            <span className="hero-v3-dot" aria-hidden="true" />
            {en ? "Freelance web developer in Cotonou, Benin" : "Développeur web freelance à Cotonou, Bénin"}
            <span className="sr-only">{" — "}</span>
          </span>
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
            ? "From mockup to launch, I handle everything: a website that’s simple to use, easy to trust and built to turn visitors into clients."
            : "De la maquette à la mise en ligne, je m’occupe de tout : un site simple à utiliser, qui inspire confiance et qui transforme vos visiteurs en clients."}
        </p>

        {/* Deux boutons : réserver un appel (agenda) et voir les projets */}
        <div className="hero-v3-actions">
          <a href={site.booking} target="_blank" rel="noopener noreferrer" className="hero-v3-book">
            <CalendarCheck size={17} strokeWidth={2} aria-hidden="true" />
            {en ? "Book a call" : "Réserver un appel"}
          </a>
          <Link href="/#projets" className="hero-v3-projects">
            {en ? "Recent projects" : "Projets récents"} <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Les interfaces, alignées côte à côte. Même hauteur pour toutes :
          chaque image prend une largeur proportionnelle à son format. */}
      <ul className="hero-v3-shots" aria-label={en ? "Interfaces I designed" : "Interfaces conçues"}>
        {shots.map((shot, i) => (
          <li key={shot.name} style={{ flexGrow: shot.width / shot.height }}>
            <Image
              src={shot.image}
              alt={en ? `${shot.name} interface` : `Interface ${shot.name}`}
              width={shot.width}
              height={shot.height}
              sizes="(max-width: 600px) 82vw, 26vw"
              priority={i < 2} /* la 1re image est l’élément principal (LCP) : chargée en priorité */
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
