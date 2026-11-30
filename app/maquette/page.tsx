// Maquette : le site actuel avec un nouveau hero et une nouvelle section « Méthode ».
// Page isolée, non indexée : la vraie page d'accueil n'est pas modifiée.
import type { Metadata } from "next";
import { MqHero, MqProcess } from "@/components/maquette/maquette";
import { Projects } from "@/components/sections/projects";
import { Services } from "@/components/sections/services";
import { About } from "@/components/sections/about";
import { ArticleList } from "@/components/articles/article-list";
import { articleCards } from "@/lib/articles";
import "./maquette.css";

export const metadata: Metadata = {
  title: "Maquette · nouveau hero",
  robots: { index: false, follow: false },
};

export default function MaquettePage() {
  return (
    <div className="mq">
      <MqHero />
      <Projects />
      <MqProcess />
      <Services withSteps={false} />
      <About />
      <ArticleList compact cards={articleCards()} />
    </div>
  );
}
