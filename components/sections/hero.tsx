"use client";
// La section d'accueil (hero), alignée à gauche : une petite phrase
// « 👋 Moi c'est Dieudonné, développeur web… » (dans le H1, pour Google),
// le grand titre, une pile d'étiquettes « stickers » qui chevauche la fin
// du titre, puis des interfaces alignées côte à côte comme preuve.
// Les styles sont dans app/styles/hero.css
import Image from "next/image";
import { useLanguage } from "@/components/language-provider";
import { BrandIcon } from "@/components/ui/brand-icon";
import { site } from "@/lib/site";

// Les étiquettes « stickers » : leur texte est posé en CSS (data-label),
// pour ne pas l'ajouter au H1 lu par Google.
const stickers = {
  fr: ["Site web", "Refonte UI/UX", "SEO", "React · Next.js"],
  en: ["Website", "UI/UX redesign", "SEO", "React · Next.js"],
};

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
          <span className="hero-v3-hello">
            <span aria-hidden="true">👋</span>{" "}
            {en
              ? "Hi, I’m Dieudonné, Front-End web developer in Cotonou, Benin"
              : "Moi c’est Dieudonné, développeur web Front-End à Cotonou, Bénin"}
          </span>{" "}
          <span className="hero-v3-title">
            {en
              ? "I help startups and entrepreneurs design, redesign and grow their digital products"
              : "J’aide les startups et entrepreneurs à concevoir, refondre et faire évoluer leurs produits numériques"}
            <span className="hero-v3-stickers" aria-hidden="true">
              {stickers[language].map((label, i) => (
                <span key={label} className={`hero-v3-sticker s${i + 1}`} data-label={label} />
              ))}
            </span>
          </span>
        </h1>

        <p className="hero-v3-subtitle">
          {en
            ? "From the first mockup to the live product: clear interfaces your users understand, built on solid code that’s ready to grow."
            : "De la première maquette au produit en ligne : des interfaces claires que vos utilisateurs comprennent, sur un code solide, prêt à évoluer."}
        </p>

        {/* Le bouton du hero : WhatsApp en direct ("Parlons de votre projet" est déjà dans la nav) */}
        <div className="hero-v3-actions">
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="hero-v3-whatsapp">
            <BrandIcon name="whatsapp" />
            {en ? "Chat on WhatsApp" : "Discutons sur WhatsApp"}
          </a>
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
              sizes="(max-width: 700px) 92vw, 26vw"
              priority={i < 2} /* la 1re image est l’élément principal (LCP) : chargée en priorité */
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
