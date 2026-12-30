// Page Création, section 2 : les chiffres sous le hero (un chiffre en gras, un texte en dessous).
// Styles : app/styles/service-page.css (classes .spg-stats…)
import type { ServicePage } from "@/lib/service-pages";

export function CreationStats({ stats }: { stats: ServicePage["stats"] }) {
  return (
    <ul className="spg-stats wrap" aria-label="En quelques chiffres">
      {stats.map((stat) => (
        // Un texte long (ex. « Collaborations & Freelance ») s'affiche un peu plus petit
        <li key={stat.value} className={stat.value.length > 15 ? "is-long" : undefined}>
          <strong>{stat.value}</strong>
          {stat.label && <span>{stat.label}</span>}
        </li>
      ))}
    </ul>
  );
}
