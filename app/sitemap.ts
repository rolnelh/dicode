// Le fichier /sitemap.xml : la liste des pages du site, envoyée à Google (Search Console).
// Les pages de service en brouillon (draft: true dans lib/service-pages.ts) n'y sont pas.
import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { hiddenProjects, projects } from "@/lib/content";
import { articles } from "@/lib/articles";
import { servicePages } from "@/lib/service-pages";
export const dynamic = "force-static";

const abs = (path: string) => (path.startsWith("http") ? path : `${site.url}${path}`);
// Date du dernier article publié ou mis à jour : sert de date pour les pages qui les listent.
const latestArticle = articles
  .map((a) => a.updatedAt ?? a.publishedAt)
  .sort()
  .at(-1);

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${site.url}/`,
      lastModified: latestArticle,
      images: ["/images/hero/forma.webp", "/images/hero/milka.webp", "/images/hero/essor.webp"].map(abs),
    },
    { url: `${site.url}/contact` },
    // Les pages de service : celles qui visent les recherches des clients.
    ...servicePages
      .filter((p) => !p.draft)
      .map((p) => ({ url: `${site.url}/services/${p.slug}`, priority: 0.9 })),
    { url: `${site.url}/articles`, lastModified: latestArticle },
    // Chaque projet avec ses visuels : ils peuvent apparaître dans Google Images.
    ...projects
      .filter((p) => !hiddenProjects.includes(p.slug)) // sans les projets cachés
      .map((p) => ({
      url: `${site.url}/projets/${p.slug}`,
      images: [p.cover ?? p.image, ...(p.gallery ?? []).map((g) => g.image)]
        .filter((src) => !src.endsWith(".svg"))
        .map(abs),
    })),
    ...articles.map((a) => ({
      url: `${site.url}/articles/${a.slug}`,
      lastModified: a.updatedAt ?? a.publishedAt,
    })),
  ];
}
