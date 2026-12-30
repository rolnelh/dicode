// Test des pages de projets. À lancer après « npm run build » : node scripts/verify-projects.mjs
//
// Il vérifie, pour chaque projet :
// - que l'accueil a un lien vers sa page (sauf les projets cachés de l'accueil) ;
// - que sa page a un seul titre H1, une description et une adresse canonique ;
// - que chaque image utilisée existe bien dans public/images ;
// - que le sitemap contient sa page.
// Puis quelques liens importants (sites d'origine, refontes).
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

// Lit une page générée par « next build » (dans .next/server/app).
// Exemple : page("projets/gozem") lit .next/server/app/projets/gozem.html
function page(route) {
  const file = `.next/server/app/${route}.html`;
  // Next.js écrit « / » sous la forme « %2F » dans les adresses d'images : on remet des « / »
  return readFileSync(file, "utf8").replaceAll("%2F", "/");
}

// Tous les projets du site
const slugs = [
  "baobab",
  "baobab-app",
  "dicode-portfolio",
  "rynva",
  "mefolio",
  "quebec-signature",
  "lexpo",
  "gozem",
  "fiacre-studio",
  "post",
];
// Ceux qui ne sont pas sur l'accueil (liste « hidden » de components/sections/projects.tsx)
const hiddenOnHome = ["dicode-portfolio", "quebec-signature"];

const home = page("index");
const sitemap = readFileSync(".next/server/app/sitemap.xml.body", "utf8");

for (const slug of slugs) {
  if (!hiddenOnHome.includes(slug)) {
    assert.ok(home.includes(`/projets/${slug}`), `Accueil : lien vers ${slug}`);
  }

  const html = page(`projets/${slug}`);
  const h1Count = (html.match(/<h1(\s|>)/g) || []).length;
  assert.equal(h1Count, 1, `${slug} : un seul H1`);
  assert.ok(html.includes('name="description"'), `${slug} : description`);
  assert.ok(html.includes('rel="canonical"'), `${slug} : adresse canonique`);

  // Chaque image <img src="/images/…"> doit exister dans public/
  for (const match of html.matchAll(/<img\b[^>]*src="(\/images\/[^"?]+)"/g)) {
    assert.ok(existsSync("public" + match[1]), `${slug} : image manquante ${match[1]}`);
  }

  // Les projets cachés : hors du sitemap et cachés de Google ; les autres : dans le sitemap
  if (hiddenOnHome.includes(slug)) {
    assert.ok(!sitemap.includes(`/projets/${slug}`), `Sitemap : ${slug} ne doit pas y être`);
    assert.ok(html.includes("noindex"), `${slug} : caché de Google (noindex)`);
  } else {
    assert.ok(sitemap.includes(`/projets/${slug}`), `Sitemap : ${slug}`);
  }
}

// Le sitemap : 3 pages (accueil, contact, articles) + 8 projets visibles + 3 articles + 2 pages de service = 16
assert.equal((sitemap.match(/<loc>/g) || []).length, 16, "Sitemap : 16 adresses");
// La page d'aperçu du portfolio ne doit pas être proposée à Google
assert.ok(!sitemap.includes("/apercu-portfolio"), "Sitemap : pas de page d'aperçu");

// Quelques liens et images importants
assert.ok(page("projets/lexpo").includes("https://lexpo-gallery.vercel.app/"));
assert.ok(page("projets/gozem").includes("https://rolnelh.github.io/gozem-refonte/"));
assert.ok(page("projets/gozem").includes("Refonte indépendante"));
assert.ok(page("projets/rynva").includes("https://rynva.app/dashboard"));
assert.ok(page("projets/mefolio").includes("/images/mefolio-dashboard.png"));

console.log("PASS : 10 projets, liens de l'accueil, H1, descriptions, images et 16 adresses du sitemap.");
