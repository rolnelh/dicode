"use client";
// Le pied de page : un seul bloc sombre, simple.
//   Ligne 1 : logo + bouton de rendez-vous
//   Ligne 2 : trois colonnes de liens (Navigation, Services, Contact)
//   Ligne 3 : copyright + réseaux sociaux
// Les styles sont dans app/styles/footer.css
import Link from "next/link";
import { CalendarCheck, Mail } from "lucide-react";
import { site } from "@/lib/site";
import { useLanguage } from "@/components/language-provider";
import { BrandIcon, type BrandName } from "@/components/ui/brand-icon";
import { Logo } from "@/components/ui/logo";

const socials: { name: BrandName; label: string; href: string }[] = [
  { name: "linkedin", label: "LinkedIn", href: site.linkedin },
  { name: "github", label: "GitHub", href: site.github },
  { name: "dribbble", label: "Dribbble", href: site.dribbble },
  { name: "behance", label: "Behance", href: site.behance },
];

export function Footer() {
  const { language } = useLanguage();
  const en = language === "en";

  // Les colonnes de liens du pied de page
  const columns: {
    title: string;
    links: { href: string; label: string; external?: boolean; icon?: BrandName | "mail" }[];
  }[] = [
    {
      title: "Navigation",
      links: [
        { href: "/", label: en ? "Home" : "Accueil" },
        { href: "/#projets", label: en ? "Projects" : "Projets" },
        { href: "/articles", label: "Articles" },
        { href: "/#a-propos", label: en ? "About" : "À propos" },
      ],
    },
    {
      title: "Services",
      links: [
        { href: "/services/creation-site-web", label: en ? "Website creation" : "Création de site web" },
        { href: "/services/reprise-site-ia", label: en ? "AI project takeover" : "Reprise de site IA" },
        { href: "/#services", label: en ? "All services" : "Tous les services" },
      ],
    },
    {
      title: "Contact",
      links: [
        { href: site.whatsapp, label: "WhatsApp", external: true, icon: "whatsapp" },
        { href: `mailto:${site.email}`, label: site.email, external: true, icon: "mail" },
        { href: "/contact", label: "Contact" },
      ],
    },
  ];

  return (
    <footer className="ft wrap">
      <div className="ft-top">
        <Link href="/" className="ft-logo" aria-label={en ? "Dicode, home" : "Dicode, accueil"}>
          <Logo strokeWidth={7} />
        </Link>
        <a href={site.booking} className="ft-button">
          <CalendarCheck size={17} aria-hidden="true" /> {en ? "Book a call" : "Réserver un appel"}
        </a>
      </div>

      <div className="ft-middle">
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title} className="ft-col">
            <h2>{col.title}</h2>
            <ul>
              {col.links.map((link) => (
                <li key={link.href}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                    >
                      {link.icon === "mail" ? (
                        <span className="ft-icon" aria-hidden="true">
                          <Mail size={14} strokeWidth={2} />
                        </span>
                      ) : (
                        link.icon && <BrandIcon name={link.icon} />
                      )}
                      {link.label}
                    </a>
                  ) : (
                    <Link href={link.href}>{link.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="ft-bottom">
        <span>
          © {new Date().getFullYear()} Dicode · {site.person}
        </span>
        <div className="ft-socials">
          {socials.map((s) => (
            <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
              <BrandIcon name={s.name} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
