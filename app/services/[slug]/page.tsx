// Une page de service (ex. /services/creation-site-web-cotonou).
// Le contenu vient de lib/service-pages.ts ; la mise en page de components/services/service-page.tsx.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServicePage, servicePages } from "@/lib/service-pages";
import { ServicePageView } from "@/components/services/service-page";
import { breadcrumbSchema, faqSchema, jsonLd, serviceSchema } from "@/lib/seo";
import { socialImage } from "@/lib/social-image";

export function generateStaticParams() {
  return servicePages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getServicePage(slug);
  if (!p) return {};
  return {
    title: { absolute: `${p.seoTitle} | Dicode` },
    description: p.seoDescription,
    alternates: { canonical: `/services/${p.slug}` },
    openGraph: {
      type: "website",
      title: `${p.seoTitle} | Dicode`,
      description: p.seoDescription,
      url: `/services/${p.slug}`,
      images: [socialImage],
    },
    twitter: { card: "summary_large_image", title: `${p.seoTitle} | Dicode`, description: p.seoDescription, images: [socialImage] },
  };
}

export default async function ServiceRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getServicePage(slug);
  if (!p) notFound();
  const json = jsonLd(
    serviceSchema(p),
    faqSchema(p.faq),
    breadcrumbSchema([
      { name: "Accueil", path: "/" },
      { name: "Services", path: "/#services" },
      { name: p.eyebrow.split(" · ")[0], path: `/services/${p.slug}` },
    ]),
  );
  return (
    <>
      <ServicePageView page={p} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
    </>
  );
}
