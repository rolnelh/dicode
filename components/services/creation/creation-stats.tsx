// Page Création, section 2 : les chiffres sous le hero.
// Un chiffre peut afficher des drapeaux à la place de son texte (champ « flags »).
// Styles : app/styles/service-page.css (classes .spg-stats…)
import type { ServicePage } from "@/lib/service-pages";
import { Flag } from "@/components/ui/flags";

export function CreationStats({ stats }: { stats: ServicePage["stats"] }) {
  return (
    <ul className="spg-stats wrap" aria-label="En quelques chiffres">
      {stats.map((stat) => (
        <li key={stat.value} className={stat.flags ? "has-flags" : undefined}>
          <strong>{stat.value}</strong>

          {/* Des drapeaux s'il y en a, sinon le texte */}
          {stat.flags ? (
            <span className="spg-flags">
              {stat.flags.map((code) => (
                <Flag key={code} code={code} />
              ))}
            </span>
          ) : (
            <span>{stat.label}</span>
          )}
        </li>
      ))}
    </ul>
  );
}
