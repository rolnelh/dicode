// Le calcul (mathématique) qui déforme une capture rectangulaire pour qu'elle épouse un écran vu en perspective.
// Pas besoin de le modifier : il est utilisé par components/projects/photographic-mockup.tsx.
export type Point = readonly [number, number];
export type Quad = readonly [Point, Point, Point, Point];
/** Calcule la déformation qui place le rectangle de la capture sur les 4 coins de l'écran
 *  (haut-gauche, haut-droite, bas-droite, bas-gauche), sans abîmer ses pixels. */
export function projectScreen(quad: Quad, sourceWidth: number, sourceHeight: number): number[] {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = quad;
  const dx1 = x1 - x2,
    dx2 = x3 - x2,
    dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2,
    dy2 = y3 - y2,
    dy3 = y0 - y1 + y2 - y3;
  const determinant = dx1 * dy2 - dx2 * dy1;
  if (Math.abs(determinant) < 1e-8) throw new Error("Invalid screen quadrilateral");
  const g = (dx3 * dy2 - dx2 * dy3) / determinant;
  const h = (dx1 * dy3 - dx3 * dy1) / determinant;
  const a = x1 - x0 + g * x1,
    b = x3 - x0 + h * x3;
  const d = y1 - y0 + g * y1,
    e = y3 - y0 + h * y3;
  return [
    a / sourceWidth,
    d / sourceWidth,
    0,
    g / sourceWidth,
    b / sourceHeight,
    e / sourceHeight,
    0,
    h / sourceHeight,
    0,
    0,
    1,
    0,
    x0,
    y0,
    0,
    1,
  ];
}
