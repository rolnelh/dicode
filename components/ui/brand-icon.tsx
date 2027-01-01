// L'icône d'un réseau social (fichiers SVG dans public/icons/).
import Image from "next/image";
export type BrandName = "linkedin" | "behance" | "substack" | "dribbble" | "github" | "whatsapp";
export function BrandIcon({ name }: { name: BrandName }) {
  return (
    <Image
      src={`/icons/${name}.svg`}
      alt=""
      aria-hidden="true"
      width={22}
      height={22}
      className="brand-icon"
    />
  );
}
