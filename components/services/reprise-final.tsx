// Page Reprise, dernière section : l'appel final. Une carte crème en dégradé avec un quadrillage léger,
// le logo au centre, le titre, une phrase et deux boutons (rendez-vous, et « Écrivez-moi » qui ouvre WhatsApp).
// Styles : app/styles/reprise-page.css (classes .rp-final…)
import { CalendarCheck } from "lucide-react";
import { WhatsappOutline } from "@/components/ui/whatsapp-outline";
import { Logo } from "@/components/ui/logo";
import { site } from "@/lib/site";

// Le message déjà écrit quand le visiteur ouvre WhatsApp
const whatsappText = "Bonjour Dieudonné, voici le lien de mon projet créé avec l’IA : ";

export function RepriseFinal() {
  return (
    <section className="rp-final wrap" aria-labelledby="rp-final-title">
      <div className="rp-final-card">
        <span className="rp-final-logo" aria-hidden="true">
          <Logo variant="mark" strokeWidth={14} />
        </span>
        <h2 id="rp-final-title">Prêt à débloquer votre projet et le mettre en ligne ?</h2>
        <p>Envoyez-moi le lien de votre prototype ou réservez un créneau de 15 minutes pour faire le point.</p>
        <div className="rp-final-actions">
          <a href={site.booking} target="_blank" rel="noopener noreferrer" className="rp-final-btn is-dark">
            <CalendarCheck size={17} aria-hidden="true" /> Réserver un appel
          </a>
          <a
            href={`${site.whatsapp}?text=${encodeURIComponent(whatsappText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rp-final-btn is-ghost"
          >
            <WhatsappOutline size={17} /> Écrivez-moi
          </a>
        </div>
      </div>
    </section>
  );
}
