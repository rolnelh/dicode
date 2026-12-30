// Aide pour les tests : trouve un fichier généré par le build, dans out/ ou dans .next/server/app/.
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
/** Renvoie le chemin d'un fichier généré, qu'il soit dans out/ ou dans .next/server/app/. */
function buildPath(file) {
  if (fs.existsSync(path.join(root, "out/index.html"))) return path.join(root, "out", file);
  if (file.startsWith("images/")) return path.join(root, "public", file);
  const route = file === "sitemap.xml" ? "sitemap.xml.body" : file.replace(/\/index\.html$/, ".html");
  return path.join(root, ".next/server/app", route);
}
module.exports = { buildPath };
