// Page /apercu-portfolio : affiche seulement le hero de l'accueil.
// Elle sert d'écran dans la maquette du projet « Dicode Portfolio » (components/projects/portfolio-mockup.tsx).
// Elle est cachée de Google (robots: noindex). Pas de galerie ici : sinon l'aperçu s'afficherait dans lui-même.
import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
export const metadata: Metadata = {
  title: "Aperçu responsive du portfolio",
  robots: { index: false, follow: false },
};
export default function PortfolioPreview() {
  return (
    <div data-portfolio-preview>
      <Hero />
    </div>
  );
}
