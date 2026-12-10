"use client";
// La section « Ce que je peux faire pour vous » : à gauche le titre et l'appel
// à l'action, à droite les 4 services, chacun avec son illustration
// (un volume plein + un volume en pointillés, voir service-illustrations.tsx).
// Les textes sont dans lib/localized-content.ts et lib/content.ts.
// Les styles sont dans app/styles/services.css
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { copy, getLocalizedServices } from "@/lib/localized-content";
import { useLanguage } from "@/components/language-provider";
import {
  BuildIllustration,
  FinishIllustration,
  RedesignIllustration,
  SeoIllustration,
} from "./service-illustrations";

const illustrations = [BuildIllustration, RedesignIllustration, FinishIllustration, SeoIllustration];

export function Services() {
  const { language } = useLanguage();
  const text = copy[language].services;
  const services = getLocalizedServices(language);

  return (
    <section id="services" className="sv section-anchor" aria-labelledby="services-title">
      <div className="wrap sv-grid">
        <div className="sv-intro">
          <p className="sv-eyebrow">{text.eyebrow}</p>
          <h2 id="services-title">{text.offerTitle}</h2>
          <p className="sv-lead">{text.intro}</p>
          <ul className="sv-promises">
            <li>
              <Check size={15} aria-hidden="true" /> {text.scope}
            </li>
            <li>
              <Check size={15} aria-hidden="true" /> {text.communication}
            </li>
          </ul>
          <Link href="/contact" className="sv-cta">
            {text.contact.replace(" ↗", "")} <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <ul className="sv-list">
          {services.map((service, i) => {
            const Illustration = illustrations[i];
            return (
              <li key={service.title}>
                <div className="sv-art">
                  <Illustration />
                </div>
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <span className="sv-tags">{service.tags}</span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
