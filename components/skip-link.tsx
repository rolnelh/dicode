"use client";
// Le lien « Aller au contenu », caché jusqu'à ce qu'on appuie sur Tab :
// il permet aux personnes qui naviguent au clavier de sauter le menu.
import { useLanguage } from "@/components/language-provider";
export function SkipLink() {
  const { language } = useLanguage();
  return (
    <a className="skip-link" href="#contenu">
      {language === "en" ? "Skip to content" : "Aller au contenu"}
    </a>
  );
}
