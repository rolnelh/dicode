// Une page de service (ex. /services/creation-site-web).
// Le contenu vient de lib/service-pages.ts ; la mise en page de components/services/service-page.tsx.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServicePage, servicePages } from "@/lib/service-pages";
import { ServicePageView } from "@/components/services/service-page";
import { ReprisePageView } from "@/components/services/reprise-page";
import { breadcrumbSchema, faqSchema, jsonLd, serviceSchema } from "@/lib/seo";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return servicePages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getServicePage(slug);
  if (!p) return {};
  // Le title : le service, puis mon nom (et pas « Dicode »).
  const title = `${p.seoTitle} | ${site.person}`;
  const image = { ...p.ogImage, width: 1200, height: 630 };
  return {
    title: { absolute: title },
    description: p.seoDescription,
    alternates: { canonical: `/services/${p.slug}` },
    // Une page en construction n'est pas proposée à Google.
    ...(p.draft ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      type: "website",
      title,
      description: p.seoDescription,
      url: `/services/${p.slug}`,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description: p.seoDescription, images: [image] },
  };
}

export default async function ServiceRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getServicePage(slug);
  if (!p) notFound();
  const json = jsonLd(
    serviceSchema(p),
    // Pas de bloc FAQ tant que la page n'a pas de questions.
    ...(p.faq.length ? [faqSchema(p.faq)] : []),
    breadcrumbSchema([
      { name: "Accueil", path: "/" },
      { name: "Services", path: "/#services" },
      { name: p.eyebrow.split(" · ")[0], path: `/services/${p.slug}` },
    ]),
  );
  return (
    <>
      {p.layout === "reprise" ? <ReprisePageView page={p} /> : <ServicePageView page={p} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
    </>
  );
}
