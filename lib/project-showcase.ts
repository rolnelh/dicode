// L'image et la couleur de fond de chaque carte projet (accueil et pages de service).
// title : un titre à afficher sur la carte à la place du nom du projet.
export const showcase: Record<
  string,
  { src: string; position?: string; dark?: boolean; bg: string; title?: { fr: string; en: string } }
> = {
  baobab: { src: "/images/baobab-mockup-4x3.webp", bg: "#868262", dark: true },
  mefolio: { src: "/images/mefolio-macbook.webp", bg: "#f7f7f7" },
  lexpo: { src: "/images/lexpo.webp", bg: "#faf0e5" },
  gozem: { src: "/images/gozem-sections-mosaic.webp", bg: "#f5f5f6" },
  "fiacre-studio": {
    src: "/images/fiacre/presentation.webp",
    position: "center top",
    bg: "#d6cfcf",
    title: { fr: "Studio de photographie", en: "Photography studio" },
  },
  "baobab-app": { src: "/images/baobab-app/parcours.webp", bg: "#edeff1" },
};
