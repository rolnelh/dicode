// Le fichier /robots.txt : dit aux moteurs de recherche ce qu'ils peuvent visiter
// (tout, sauf /api/) et où trouver le sitemap.
import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
