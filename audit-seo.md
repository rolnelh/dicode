# Audit SEO : dicodee.vercel.app

*Date : 10 décembre 2026. Méthode : build de production (`next build` puis `next start`). Le HTML a été lu **avec JavaScript désactivé**, c'est-à-dire comme le premier passage de Google. Les 16 URL du sitemap ont été auditées, ainsi que `/apercu-portfolio` et une page 404.*

---

## 1. Synthèse

| Domaine | Note | En bref |
|---|---|---|
| Balises `<title>` | 🟠 | Bonnes sur la plupart des pages. **Les 3 articles dépassent 60 caractères.** La page 404 reprend le titre de l'accueil. |
| Meta descriptions | 🟢 | Toutes sont présentes, uniques et entre 107 et 159 caractères. |
| Open Graph / Twitter | 🔴 | `og:type`, `og:locale` et `og:site_name` **manquent sur 15 pages sur 16**. La carte Twitter est **« summary » (petite vignette)** sur les projets, les articles et /articles. |
| H1 | 🟠 | Un seul H1 par page. Celui de l'accueil ne contient aucun mot-clé du `<title>`. Les H1 des projets se limitent au nom du projet. |
| H2 / H3 / hiérarchie | 🟠 | L'accueil a des niveaux décalés et un H2 de modale (ebook) intercalé dans la section « À propos ». |
| Contenu indexable | 🔴 | Sur les fiches projets, **les étapes 2 et 3 n'existent pas dans le HTML** (carrousel côté client). Il reste 90 à 160 mots par page. |
| Maillage interne / liens contextuels | 🔴 | Articles et projets sont des **culs-de-sac** : aucun lien dans le corps du texte vers d'autres articles, projets ou services. |
| Technique (canonical, robots, sitemap, lang) | 🟢 | Propre. Seuls deux détails restent, sur la 404 et la page d'aperçu. |
| Données structurées (JSON-LD) | 🟢 | Person, WebSite, ProfilePage, CreativeWork, BreadcrumbList et Article sont présents. Il manque `image` sur Article. |
| Images (alt) | 🟢 | Les alt sont bons sur le contenu et vides sur le décoratif. Exception : le visuel principal des fiches projets n'a pas d'alt. |

### Les 5 priorités

1. **Ajouter `og:type`, `og:locale`, `og:site_name` et `twitter:card: summary_large_image`** sur toutes les pages (§3).
2. **Raccourcir les titres des 3 articles** à 60 caractères au plus (§2).
3. **Rendre les 3 étapes des projets présentes dans le HTML** et enrichir ces pages (§5).
4. **Ajouter des liens contextuels** : article ↔ article, article ↔ projet, projet ↔ projet suivant (§6).
5. **Mettre des mots-clés dans le H1 de l'accueil** et corriger la hiérarchie des titres (§4).

---

## 2. Balises `<title>`

Repère : **50 à 60 caractères** (environ 580 px sur Google). Au-delà, Google coupe ou réécrit le titre.

| Page | Longueur | Titre | Verdict |
|---|---|---|---|
| `/` | 63 | Développeur Front-End React & Next.js à Cotonou, Bénin \| Dicode | 🟠 Limite. « \| Dicode » risque d'être coupé. Bon ciblage. |
| `/contact` | 50 | Contact · Développeur Front-End freelance \| Dicode | 🟢 |
| `/articles` | 62 | Articles · Qualité web, QA et développement Front-End \| Dicode | 🟠 Un peu long |
| `/projets/baobab` | 30 | Baobab · Site vitrine \| Dicode | 🟢 longueur, 🟠 peu descriptif |
| `/projets/dicode-portfolio` | 40 | Dicode — Portfolio · Portfolio personnel | 🟢 (marque déjà dans le nom) |
| `/projets/rynva` | 35 | Rynva · Interface créative \| Dicode | 🟢 / 🟠 |
| `/projets/mefolio` | 38 | MeFolio · Plateforme créative \| Dicode | 🟢 / 🟠 |
| `/projets/quebec-signature` | 54 | Déménagement Québec Signature · Refonte UI/UX \| Dicode | 🟢 |
| `/projets/lexpo` | 35 | L’Expo · Galerie numérique \| Dicode | 🟢 / 🟠 |
| `/projets/gozem` | 37 | Gozem · Refonte indépendante \| Dicode | 🟢 / 🟠 |
| `/projets/fiacre-studio` | 49 | Fiacre Studio · Portfolio de photographe \| Dicode | 🟢 |
| `/projets/baobab-app` | 50 | Baobab — Application · Application mobile \| Dicode | 🟢 |
| `/projets/post` | 34 | Post · Application mobile \| Dicode | 🟢 / 🟠 |
| `/articles/checklist-qa-avant-mise-en-ligne` | **67** | QA avant la mise en ligne : les vérifications qui comptent \| Dicode | 🔴 Trop long |
| `/articles/vibengo-tests-qa-produits-web` | **75** | VibenGo : rendre les tests QA plus lisibles pour les créateurs web \| Dicode | 🔴 Trop long |
| `/articles/creation-web-ia-du-prototype-au-site-fiable` | **85** | Développer et apprendre à l’ère de l’IA : ma démarche et les réflexes utiles \| Dicode | 🔴 Trop long |
| 404 | 63 | *(titre de l'accueil)* | 🔴 Doit être « Page introuvable \| Dicode » |

**Recommandations**

- **Articles** : ajouter un champ `seoTitle` court dans `lib/articles.ts` et l'utiliser dans `generateMetadata` (`app/articles/[slug]/page.tsx`). Le H1 long reste sur la page. Propositions :
  - « Checklist QA avant mise en ligne d’un site web » (47 + 9 = 56)
  - « VibenGo : des tests QA lisibles pour vos sites » (47 + 9 = 56)
  - « Créer un site web avec l’IA : méthode et réflexes » (50 + 9 = 59)
- **Projets** : les titres ont la bonne longueur mais parlent peu à Google. Il reste de la place pour un mot-clé métier, par exemple « Baobab : site vitrine de BD en Next.js | Dicode » ou « Rynva : application web Next.js & Supabase | Dicode ».
- **Accueil** : on peut gagner quelques caractères avec « Développeur Front-End React & Next.js à Cotonou | Dicode » (56). « Bénin » est déjà dans la description.
- **404** : ajouter `export const metadata = { title: "Page introuvable" }` dans `app/not-found.tsx`.

---

## 3. Meta descriptions

Repère : **120 à 155 caractères** (environ 920 px). Plus court, la description est sous-exploitée ; plus long, elle est tronquée.

| Page | Longueur | Verdict |
|---|---|---|
| `/` | 159 | 🟠 Limite haute. Mots-clés bien présents (React, Next.js, Cotonou, Bénin). |
| `/contact` | 158 | 🟠 Limite haute, bon contenu |
| `/articles` | 145 | 🟢 |
| `/projets/baobab` | **107** | 🟠 Courte. Ajouter la techno ou le rôle. |
| `/projets/dicode-portfolio` | 133 | 🟢 |
| `/projets/rynva` | 138 | 🟢 |
| `/projets/mefolio` | 125 | 🟢 |
| `/projets/quebec-signature` | 126 | 🟢 |
| `/projets/lexpo` | 142 | 🟢 |
| `/projets/gozem` | 143 | 🟢 |
| `/projets/fiacre-studio` | 153 | 🟢 |
| `/projets/baobab-app` | **118** | 🟠 Un peu courte |
| `/projets/post` | 145 | 🟢 |
| Articles (3) | 151 / 149 / 134 | 🟢 |
| 404 | 159 | 🟠 Reprend celle de l'accueil (sans impact, la page est en noindex) |

Toutes les descriptions sont **uniques**. Le principe de `projectSeo()` (résumé + rôle + technos, coupé proprement à 158 caractères) est bon. Pour Baobab, les technologies sont absentes de `projectCraft` : la description s'arrête donc au rôle.

---

## 4. Open Graph et Twitter Cards : le point le plus faible

### 4.1 Balises manquantes (🔴)

Dans Next.js, l'objet `openGraph` d'une page **remplace entièrement** celui du layout : il ne le complète pas. Résultat :

| Balise | Accueil | Contact | /articles | Projets (10) | Articles (3) |
|---|---|---|---|---|---|
| `og:title` | ✅ | ✅ | ✅ | ✅ | ✅ |
| `og:description` | ✅ | ✅ | ✅ | ✅ | ✅ |
| `og:url` | ✅ | ✅ | ✅ | ✅ | ✅ |
| `og:image` (1200×630) | ✅ | ✅ | ✅ | ✅ (générée) | ✅ (générée) |
| `og:type` | ✅ website | ❌ | ❌ | ✅ article | ✅ article |
| `og:locale` | ✅ fr_FR | ❌ | ❌ | ❌ | ❌ |
| `og:site_name` | ✅ | ❌ | ❌ | ❌ | ❌ |
| `twitter:card` | ✅ large | ✅ large | 🔴 **summary** | 🔴 **summary** | 🔴 **summary** |
| `article:published_time` | – | – | – | – | ✅ |

**Correctif** : créer un objet de base partagé, par exemple dans `lib/seo.ts`.

```ts
export const baseOpenGraph = { siteName: "Dicode", locale: "fr_FR", type: "website" as const };
export const baseTwitter = { card: "summary_large_image" as const };
```

Puis l'étaler dans chaque page : `openGraph: { ...baseOpenGraph, type: "article", title, … }` et `twitter: { ...baseTwitter, title, … }`.

Avec `twitter:card = summary`, X, et en partie LinkedIn et Slack, affichent **une petite vignette carrée** au lieu de la grande image 1200×630 générée pour chaque projet et article.

### 4.2 Contenu des balises OG

| Page | og:title | Longueur | Remarque |
|---|---|---|---|
| `/` | Dicode · J’aide les startups et entrepreneurs à faire évoluer leurs produits numériques | **87** | 🟠 Coupé vers 60 à 70 caractères sur Facebook, LinkedIn et WhatsApp. Proposition : « Dicode · Je fais évoluer vos produits numériques » (49). |
| `/contact` | Parlons de votre projet web \| Dicode | 36 | 🟢 |
| `/articles` | Articles \| Dicode | 17 | 🟠 Trop pauvre. Proposition : « Articles QA & développement web \| Dicode ». |
| Projets | « Baobab \| Dicode », « Post \| Dicode »… | 13 à 38 | 🟠 Aucun contexte au partage. Reprendre le `<title>` (« Baobab · Site vitrine \| Dicode »). |
| Articles | = H1 sans marque | 58 à 76 | 🟢 / 🟠 76 caractères pour l'article IA |

| Page | og:description | Longueur | Remarque |
|---|---|---|---|
| `/` | 124 | 🟢 | |
| `/contact` | 81 | 🟢 | `twitter:description` différente et très courte (44), à aligner |
| `/articles` | 62 | 🟠 | Un peu courte |
| Projets et articles | = meta description | 🟢 | |

- **`og:image:alt`** est identique sur les 10 projets (« Projet réalisé par Dieudonné Houndagnon… ») et sur les 3 articles. Mieux vaut y mettre le nom du projet ou le titre de l'article.
- Les images OG existent bien : `public/og/dicode-partage.png` fait 1200×630, et les images des projets et articles sont générées par `opengraph-image.tsx`. 🟢

---

## 5. Structure des titres (H1 → H6) et contenu

### 5.1 H1

| Page | H1 | Verdict |
|---|---|---|
| `/` | J’aide les startups et entrepreneurs à concevoir, refondre et faire évoluer leurs produits numériques | 🟠 Unique et clair, mais **sans « développeur », « Front-End », « React/Next.js » ni « Cotonou »**, alors que le `<title>` vise ces mots. Le H1 et le title doivent se renforcer. |
| `/contact` | Une idée, un site à repenser ?⏎Parlons de votre projet 👋 | 🟠 Un `<br>` sans espace (le texte brut devient « repenser ?Parlons »), un emoji dans le H1, et aucun mot-clé. |
| `/articles` | Des idées à mettre en pratique. | 🟠 Vague. Ex. : « Articles sur la qualité web, le QA et le développement Front-End ». |
| Projets | « Baobab », « Post », « Rynva »… | 🟠 Nom seul. « Post » ou « Rynva » ne disent rien à Google. Ajouter le type, par ex. « Post — application mobile de planification de contenus ». |
| Articles | = titre de l'article | 🟢 |
| 404 | Cette page n’existe pas. | 🟢 |

**Accueil, piste concrète** : garder la phrase d'accroche et y insérer le métier, par exemple un sur-titre dans le H1 (`<h1><span class="eyebrow">Développeur Front-End React & Next.js à Cotonou</span> J’aide les startups…</h1>`). Autre option : reformuler, par exemple « Développeur Front-End, j’aide les startups… ».

### 5.2 Hiérarchie de l'accueil (HTML réel, dans l'ordre)

```
H1  J’aide les startups et entrepreneurs…
H2  Projets récents
  H3 ×10  (noms des projets)                       ✅
H2  Comment se passe votre projet ?
  H3 ×3   (étapes)                                 ✅
  H3  Ce que je peux faire pour vous               🔴 section à part → devrait être H2
    H4 ×3 (Création, Refonte, Reprise)             🔴 → H3
H2  Développer votre produit, comprendre votre activité.   🟠 vague (section « À propos »)
H2  Crée ton premier site avec l’IA                🔴 titre de la modale ebook (<dialog>), placé AU MILIEU de « À propos »
  H3  Ce que tu trouveras dedans
  H3  Ce que j’apporte                             🔴 ces 3 H3 appartiennent à « À propos »,
  H3  Langages & outils                               mais se retrouvent sous le H2 de l'ebook
  H3  Ce que je réalise
H2  Créer n’est que le début.                      🟠 vague (section Articles)
  H3 ×3   (titres d'articles)                      ✅
```

**Correctifs**

- `components/sections/services.tsx:64` : passer `offerTitle` en `<h2>` (et la section en `<section>` propre) ; ligne 74 : passer de `<h4>` à `<h3>`.
- `components/ebook-button.tsx:65` et `:72` : la modale est rendue dans le DOM au milieu de la section « À propos ». Il faut soit la sortir de la section (portail en fin de `<body>`), soit remplacer ses `<h2>`/`<h3>` par des éléments non-titres (`<p>` stylé + `aria-labelledby`). Au passage, le tutoiement de la modale détonne avec le vouvoiement du reste du site.
- Les H2 « Développer votre produit, comprendre votre activité. » et « Créer n’est que le début. » ne disent pas de quoi parle la section. Pistes : « À propos : développeur Front-End à Cotonou » et « Articles : qualité web et développement ».

### 5.3 Fiches projets : contenu caché (🔴 important)

`components/projects/project-detail.tsx:37-112` affiche les étapes « Comment je l’ai conçu, en 3 étapes » dans un carrousel `useState`. **Seule l'étape 1 est dans le HTML.** Les étapes 2 et 3 n'apparaissent qu'après un clic, donc Google ne les voit pas.

- H2 « Comment je l’ai conçu, en **3** étapes » → **un seul H3** indexé.
- Les fiches font **90 à 160 mots** : c'est du contenu mince (thin content).

**Correctif** : rendre les 3 étapes dans le HTML (toutes en `<h3>`, les inactives masquées par CSS ou empilées sur mobile), ou afficher la liste complète. Enrichir aussi chaque fiche avec un paragraphe « Contexte / Défi / Résultat » de 150 à 300 mots. C'est ce qui donne à ces pages une chance de se positionner, par exemple sur « refonte site déménagement » ou « site photographe ».

### 5.4 Volume de texte (zone `<main>`)

| Page | Mots | Verdict |
|---|---|---|
| `/` | 539 | 🟢 |
| `/contact` | 121 | 🟠 (acceptable pour un contact) |
| `/articles` | **55** | 🟠 Ajouter 2 ou 3 phrases d'introduction |
| Projets | 90 à 161 | 🔴 Mince |
| Articles | 722 / 762 / 1022 | 🟢 |

---

## 6. Liens internes et liens contextuels

### 6.1 Ce qui va bien

- L'accueil relie les 10 projets, les 3 articles, `/articles` et `/contact`. 🟢
- Les ancres sont descriptives (« Découvrir : Baobab », titres d'articles). 🟢
- Tous les liens externes `target="_blank"` ont `rel="noopener noreferrer"`. 🟢
- Les articles citent des sources d'autorité (Playwright, W3C WAI, web.dev), ce qui renforce l'E-E-A-T. 🟢
- Le lien image doublon des cartes projets est bien en `aria-hidden` / `tabIndex=-1`, avec une image qui a un alt. 🟢

### 6.2 Problèmes

| Page | Liens internes dans le contenu | Problème |
|---|---|---|
| Articles (3) | 2 : « ← Tous les articles », « Parlons-en ↗ » | 🔴 **Aucun lien contextuel dans le texte.** Les deux articles QA ne se citent pas, aucun lien vers un projet ni vers l'offre. |
| Projets (10) | 2 : « ← Tous les projets » (`/#projets`), « Un projet dans cet esprit ? Parlons-en ↗ » | 🔴 **Culs-de-sac** : pas de projet suivant / précédent, pas de projets liés, pas d'article lié. |
| `/contact` | 0 | 🟠 Aucun lien vers les projets ou les articles (preuves de confiance). |
| `/articles` | 3 | 🟢 |

Autres remarques :

- Les liens externes des articles sont **en double** (dans le texte et dans « Sources »). C'est sans gravité, mais on peut alléger.
- La flèche « ↗ » est utilisée sur des liens **internes** (« Parlons-en ↗ », « Tous les articles ↗ »). Par convention, elle signale un lien externe.
- « ← Tous les projets » pointe vers `/#projets` (une ancre). C'est correct, mais il n'existe pas de page `/projets` indexable qui listerait les réalisations.

### 6.3 Plan de maillage proposé

1. **Article ↔ article** : « Checklist QA » ↔ « VibenGo » (même sujet), et « IA » → « Checklist QA » (étape « Vérifier le site »).
2. **Article → projet** : depuis l'article IA, lier « Dicode — Portfolio » et « Post » (prototype assisté par l'IA). Depuis la checklist QA, lier une refonte (Gozem, Québec Signature).
3. **Projet → projet** : un bloc « Projet suivant » ou « Autres projets » (2 ou 3 cartes) en bas de `project-detail.tsx`.
4. **Projet ↔ article** : un bloc « À lire aussi » quand le sujet colle.
5. **Contact** : une ligne « Voir mes réalisations » vers `/#projets` et les deux meilleurs projets.
6. Ancres : écrire en mots-clés, par exemple « ma checklist QA avant mise en ligne » plutôt que « cet article ».

---

## 7. Technique

| Point | État |
|---|---|
| `<html lang="fr">` | 🟢 |
| Canonical absolue et auto-référente sur les 16 pages | 🟢 |
| `robots.txt` (autorise tout, bloque `/api/`, déclare le sitemap) | 🟢 La directive `Host:` est ignorée par Google (sans effet). |
| `sitemap.xml` : 16 URL et images des projets | 🟢 `lastModified` absent sur les projets et le contact (facultatif) |
| Page 404 : statut 404 + `noindex` | 🟢 Mais canonical → accueil et titre de l'accueil (à corriger, cf. §2) |
| `/apercu-portfolio` : `noindex, nofollow`, hors sitemap | 🟢 Mais canonical → accueil : signal contradictoire avec le noindex, retirer la canonical |
| Vérification Google Search Console | 🟢 |
| `llms.txt` | 🟢 |
| Version anglaise | 🟠 Bascule côté client (localStorage) : **non indexable**, pas de `hreflang`. Il faudrait des routes `/en/…` si le public anglophone compte. |
| Domaine | 🟠 `dicodee.vercel.app` : un domaine propre (dicode.dev, dicode.bj…) renforcerait marque et confiance. Il suffit ensuite de changer `NEXT_PUBLIC_SITE_URL`. |
| Images `next/image` (AVIF/WebP) | 🟢 |

---

## 8. Données structurées (JSON-LD)

| Page | Schémas | Verdict |
|---|---|---|
| Toutes | Person (avec `sameAs`, `knowsAbout`, adresse Cotonou) + WebSite | 🟢 Très bien construit |
| `/` | + ProfilePage | 🟢 |
| Projets | + CreativeWork + BreadcrumbList | 🟢 |
| Articles | + Article + BreadcrumbList | 🟠 **`image` absent** (recommandé par Google pour les résultats enrichis Article). Ajouter `image: \`${site.url}/articles/${a.slug}/opengraph-image\`` ou l'illustration de l'article dans `articleSchema()` (`lib/seo.ts`). |
| `/articles` | – | 🟠 Pas de `CollectionPage` / `ItemList` ni de BreadcrumbList (facultatif) |
| `/contact` | – | 🟠 Un `ContactPage` serait possible (facultatif) |

Le fil d'Ariane des projets va directement de « Accueil » au projet. C'est cohérent, puisqu'il n'existe pas de page `/projets`.

---

## 9. Images et attributs alt

- Accueil : les images de contenu ont des alt descriptifs. Les icônes, pictogrammes de process et logos de technos ont un `alt=""`, ce qui est correct pour du décoratif. 🟢
- **Fiches projets** : le visuel principal (ex. `baobab-mockup.webp`) a `alt=""` et apparaît deux fois. C'est l'image principale de la page : elle mérite un alt (« Maquette du site Baobab sur ordinateur et mobile »). 🟠
- Les noms de fichiers sont explicites (`baobab-accueil.webp`, `gozem-sections-mosaic.png`). 🟢

---

## 10. Plan d'action

| # | Action | Fichier(s) | Effort | Impact |
|---|---|---|---|---|
| 1 | Base OG/Twitter partagée (`og:type`, `og:locale`, `og:site_name`, `summary_large_image`) | `lib/seo.ts`, `app/*/page.tsx` | 30 min | Élevé (partages) |
| 2 | `seoTitle` court pour les 3 articles | `lib/articles.ts`, `app/articles/[slug]/page.tsx` | 15 min | Élevé |
| 3 | 3 étapes des projets dans le HTML et contenu enrichi | `components/projects/project-detail.tsx`, `lib/project-craft.ts` | 1 à 3 h | Élevé |
| 4 | Liens contextuels dans les articles et bloc « Autres projets » | `lib/articles.ts`, `project-detail.tsx` | 1 h | Élevé |
| 5 | H1 de l'accueil avec mots-clés et hiérarchie H2/H3 (services, modale ebook) | `hero.tsx`, `services.tsx`, `ebook-button.tsx` | 30 min | Moyen |
| 6 | og:title plus riches (accueil raccourci, projets, /articles) | `layout.tsx`, `app/articles/page.tsx`, `app/projets/[slug]/page.tsx` | 15 min | Moyen |
| 7 | `image` dans le JSON-LD Article | `lib/seo.ts` | 5 min | Moyen |
| 8 | Alt du visuel principal des projets et `og:image:alt` spécifique | `project-detail.tsx`, `opengraph-image.tsx` | 20 min | Faible à moyen |
| 9 | Titre de la 404, canonical de `/apercu-portfolio`, `<br>` du H1 contact | `not-found.tsx`, `apercu-portfolio/page.tsx`, `contact-content.tsx` | 10 min | Faible |
| 10 | Domaine personnalisé, routes `/en` avec hreflang | config Vercel, `app/` | variable | Moyen à long terme |
