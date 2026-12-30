// Page Création, section 5 : quelques sites réalisés.
// La liste des projets à montrer est dans lib/service-pages.ts (champ « projects »).
// L'image et le titre de chaque carte viennent de lib/project-showcase.ts, sinon de lib/content.ts.
// Styles : app/styles/service-page.css (classes .spg-projects…)
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/content";
import { showcase } from "@/lib/project-showcase";

export function CreationProjects({ slugs }: { slugs: string[] }) {
  // On retrouve chaque projet à partir de son adresse (slug) ; on ignore ceux qui n'existent pas.
  const shown = [];
  for (const slug of slugs) {
    const project = projects.find((p) => p.slug === slug);
    if (project) shown.push(project);
  }

  return (
    <section className="spg-block wrap" aria-labelledby="spg-projets">
      <h2 id="spg-projets">Quelques sites que j’ai réalisés</h2>
      <ul className="spg-projects">
        {shown.map((project) => {
          const look = showcase[project.slug];
          const title = look?.title?.fr ?? project.name;
          const image = look?.src ?? project.cover ?? project.image;

          return (
            <li key={project.slug}>
              <Link href={`/projets/${project.slug}`}>
                <span className="spg-project-media" style={{ background: look?.bg }}>
                  <Image
                    src={image}
                    alt={`${title} — ${project.category}`}
                    fill
                    sizes="(max-width: 760px) 92vw, 45vw"
                    style={{ objectFit: "cover", objectPosition: look?.position ?? "center" }}
                  />
                </span>
                <span className="spg-project-text">
                  <strong>{title}</strong>
                  <span>{project.summary}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
