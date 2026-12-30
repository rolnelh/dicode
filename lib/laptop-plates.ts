// Les photos d'ordinateurs portables utilisées comme maquettes (components/projects/photographic-mockup.tsx).
// screen = la position des 4 coins de l'écran sur la photo, en pixels : haut-gauche, haut-droite, bas-droite, bas-gauche.
import type { LaptopPlate } from "@/components/projects/photographic-mockup";
/** Les coins de l'écran mesurés sur chaque photo : haut-gauche, haut-droite, bas-droite, bas-gauche. */
export const laptopPlates: Record<string, LaptopPlate> = {
  mefolio: {
    src: "/images/mefolio-laptop-scene.png",
    width: 1536,
    height: 1024,
    screen: [
      [437, 125],
      [1299, 114],
      [1290, 686],
      [405, 658],
    ],
  },
  "quebec-signature": {
    src: "/images/quebec-laptop-scene.png",
    width: 1536,
    height: 1024,
    screen: [
      [338, 130],
      [1203, 130],
      [1210, 655],
      [331, 655],
    ],
  },
};
