// Page Création, section 3 : « Ce qui est inclus dans votre site ».
// De petites cartes pastel (icône + titre + sous-titre), puis un bandeau noir avec deux boutons.
// Styles : app/styles/service-page.css (classes .spg-included…, .spg-band…)
import { ArrowUpRight, Gauge, LifeBuoy, MessageCircle, Palette, SearchCheck, Smartphone } from "lucide-react";
import type { ServicePage } from "@/lib/service-pages";
import { site } from "@/lib/site";

// L'icône de chaque carte. Le nom (palette, phone…) est celui écrit dans lib/service-pages.ts.
const ICONS = {
  palette: Palette,
  phone: Smartphone,
  search: SearchCheck,
  gauge: Gauge,
  message: MessageCircle,
  support: LifeBuoy,
};

export function CreationIncluded({ items }: { items: ServicePage["included"] }) {
  return (
    <section className="spg-block spg-included-block wrap" aria-labelledby="spg-inclus">
      <h2 id="spg-inclus">
        Ce qui est inclus
        <br />
        dans <em>votre site</em>
      </h2>

      <ul className="spg-included">
        {items.map((item, i) => {
          const Icon = ICONS[item.icon];
          // 6 couleurs pastel qui se suivent : tone-0 à tone-5
          const tone = `tone-${i % 6}`;
          return (
            <li key={item.title} className={tone}>
              <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
              <h3>
                {item.title}
                <span>{item.sub}</span>
              </h3>
            </li>
          );
        })}
      </ul>

      {/* Le bandeau sous les cartes : une phrase et deux boutons */}
      <div className="spg-band">
        <p>Votre site, pensé pour votre activité, du premier croquis à la mise en ligne.</p>
        <div className="spg-band-actions">
          <a href={site.booking} target="_blank" rel="noopener noreferrer" className="spg-band-main">
            Réserver un appel
            <span aria-hidden="true">
              <ArrowUpRight size={14} />
            </span>
          </a>
          <a href="#spg-projets" className="spg-band-alt">
            Voir mes réalisations
            <span aria-hidden="true">
              <ArrowUpRight size={14} />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
