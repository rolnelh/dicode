"use client";
// Le contenu de la page Contact : la carte du formulaire, avec à gauche le titre de la page
// et les liens pour écrire directement (e-mail, WhatsApp).
// Les textes sont dans lib/localized-content.ts (copy.fr.contact et copy.en.contact).
import { Mail } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { WhatsappOutline } from "@/components/ui/whatsapp-outline";
import { useLanguage } from "@/components/language-provider";
import { copy } from "@/lib/localized-content";
import { site } from "@/lib/site";

export function ContactContent({ deliveryEnabled }: { deliveryEnabled: boolean }) {
  const { language } = useLanguage();
  const text = copy[language].contact;
  return (
    <div className="contact-page wrap">
      <ContactForm deliveryEnabled={deliveryEnabled}>
        <div className="contact-heading">
          <p className="hand">{text.hand}</p>
          <h1>
            {text.title[0]} {text.title[1]} <span aria-hidden="true">👋</span>
          </h1>
          <p>{text.intro}</p>
        </div>
        {/* En bas de la colonne : écrire directement, par e-mail ou sur WhatsApp */}
        <div className="contact-direct">
          <p>{text.direct}</p>
          <a href={`mailto:${site.email}`}>
            <Mail size={16} aria-hidden="true" /> {site.email}
          </a>
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
            <WhatsappOutline size={16} /> WhatsApp
          </a>
        </div>
      </ContactForm>
    </div>
  );
}
