"use client";
// La barre de navigation : une "pilule" avec le logo, les liens,
// le choix de langue et le bouton WhatsApp.
// « Services » ouvre un menu déroulant avec les pages de service (au survol, au clic ou au clavier).
// Les styles sont dans app/styles/header.css
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Code2, Menu, Wrench, X } from "lucide-react";
import { WhatsappOutline } from "@/components/ui/whatsapp-outline";
import { useLanguage } from "@/components/language-provider";
import { Logo } from "@/components/ui/logo";
import { site } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false); // menu mobile ouvert ou fermé
  const { language, setLanguage } = useLanguage();
  const en = language === "en";
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false); // la page a-t-elle défilé ?
  const [servicesOpen, setServicesOpen] = useState(false); // menu déroulant « Services » ouvert ?

  // La nav est transparente en haut de page, et prend un fond dès qu'on défile.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // On referme les menus quand on change de page.
  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [path]);

  // Pour ajouter un lien : ajoute une ligne ici.
  const links = [
    { href: "/", label: en ? "Home" : "Accueil" },
    { href: "/#projets", label: en ? "Projects" : "Projets" },
    { href: "/#services", label: "Services" },
    { href: "/#a-propos", label: en ? "About" : "À propos" },
    { href: "/contact", label: "Contact" },
  ];

  // Les pages de service, affichées dans le menu déroulant « Services ».
  // Pour en ajouter une : ajoute une ligne ici (et la page dans lib/service-pages.ts).
  const servicePages = [
    {
      href: "/services/creation-site-web",
      icon: Code2,
      label: en ? "Website creation" : "Création de site web",
      text: en ? "Showcase site, landing page or SaaS" : "Site vitrine, landing page ou SaaS",
    },
    {
      href: "/services/reprise-site-ia",
      icon: Wrench,
      label: en ? "AI website takeover" : "Reprise de site IA",
      text: en ? "Finish a project built with AI" : "Finaliser un projet créé avec l’IA",
    },
  ];

  return (
    <header className={scrolled || open ? "nav-wrap scrolled" : "nav-wrap"}>
      <div className="nav">
        <Link href="/" className="nav-logo" aria-label={en ? "Dicode, home" : "Dicode, accueil"}>
          <Logo className="nav-logo-svg" />
        </Link>

        <nav className="nav-links" aria-label={en ? "Main navigation" : "Navigation principale"}>
          {links.map((link) =>
            link.label === "Services" ? (
              // « Services » : le lien vers la section de l'accueil, et le menu déroulant
              <div
                key={link.href}
                className={servicesOpen ? "nav-drop is-open" : "nav-drop"}
                onMouseLeave={() => setServicesOpen(false)}
                onKeyDown={(event) => event.key === "Escape" && setServicesOpen(false)}
              >
                <button
                  type="button"
                  className={path.startsWith("/services") ? "nav-drop-btn active" : "nav-drop-btn"}
                  aria-expanded={servicesOpen}
                  aria-controls="nav-services"
                  onClick={() => setServicesOpen(!servicesOpen)}
                >
                  {link.label}
                  <ChevronDown size={14} aria-hidden="true" />
                </button>
                {/* Après un clic sur un lien, on retire le focus pour que le panneau se referme */}
                <div
                  id="nav-services"
                  className="nav-drop-panel"
                  onClick={() => (document.activeElement as HTMLElement | null)?.blur()}
                >
                  {servicePages.map((page) => {
                    const Icon = page.icon;
                    return (
                      <Link key={page.href} href={page.href} className={path === page.href ? "active" : ""}>
                        <span className="nav-drop-icon" aria-hidden="true">
                          <Icon size={17} strokeWidth={1.8} />
                        </span>
                        <span>
                          <b>{page.label}</b>
                          <small>{page.text}</small>
                        </span>
                      </Link>
                    );
                  })}
                  <Link href="/#services" className="nav-drop-all">
                    {en ? "All services →" : "Tous les services →"}
                  </Link>
                </div>
              </div>
            ) : (
              <Link key={link.href} href={link.href} className={path === link.href ? "active" : ""}>
                {link.label}
              </Link>
            ),
          )}
        </nav>

        <div className="nav-right">
          <div className="nav-lang" role="group" aria-label={en ? "Website language" : "Langue du site"}>
            <button type="button" aria-pressed={!en} onClick={() => setLanguage("fr")}>
              FR
            </button>
            <button type="button" aria-pressed={en} onClick={() => setLanguage("en")}>
              EN
            </button>
          </div>
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-cta"
            aria-label={en ? "Message me on WhatsApp" : "Écrivez-moi sur WhatsApp"}
          >
            <WhatsappOutline size={18} />
            {/* Libellé complet sur ordinateur, court sur tablette et mobile */}
            <span className="nav-cta-long">{en ? "Message me" : "Écrivez-moi"}</span>
            <span className="nav-cta-short">{en ? "Message" : "Écrire"}</span>
          </a>
          <button
            type="button"
            className="nav-burger"
            aria-label={open ? (en ? "Close menu" : "Fermer le menu") : en ? "Open menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="nav-mobile"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Menu affiché uniquement sur mobile, quand on clique sur le bouton */}
      {open && (
        <nav
          id="nav-mobile"
          className="nav-mobile"
          aria-label={en ? "Mobile navigation" : "Navigation mobile"}
        >
          {links.map((link) => (
            <div key={link.href} className="nav-mobile-group">
              <Link href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </Link>
              {/* Sous « Services » : les pages de service, en retrait */}
              {link.label === "Services" &&
                servicePages.map((page) => (
                  <Link key={page.href} href={page.href} className="nav-mobile-sub" onClick={() => setOpen(false)}>
                    {page.label}
                  </Link>
                ))}
            </div>
          ))}
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
            {en ? "Message me on WhatsApp ↗" : "Écrivez-moi sur WhatsApp ↗"}
          </a>
        </nav>
      )}
      {/* Sur mobile, le bouton message quitte le header et flotte en bas à droite */}
      <a
        href={site.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="msg-widget"
        aria-label={en ? "Message me on WhatsApp" : "Écrivez-moi sur WhatsApp"}
      >
        <WhatsappOutline size={25} />
      </a>
    </header>
  );
}
