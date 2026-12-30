"use client";
// Le formulaire de la page Contact.
//
// Deux façons d'envoyer le message, selon « deliveryEnabled » :
// - true  : le message part vers notre serveur (/api/contact, fichier app/api/contact/route.ts) ;
// - false : on ouvre la messagerie du visiteur avec un e-mail déjà rédigé (lien « mailto: »).
//
// Avant l'envoi, on vérifie les champs. En cas d'erreur, un message s'affiche sous le champ.
// Tous les textes (FR et EN) sont dans lib/localized-content.ts (copy.fr.form et copy.en.form).
// Styles : app/globals.css (classes .contact-form, .field…)
import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";
import { useLanguage, type Language } from "@/components/language-provider";
import { copy, getBudgetOptions, getNeedOptions } from "@/lib/localized-content";

// Les champs qu'on vérifie
type Field = "name" | "email" | "need" | "message";
// Le nom d'un message d'erreur (ex. « requiredName »), défini dans les textes
type ErrorKey = keyof typeof copy.fr.form.errors;
// Pour chaque champ en erreur, le nom de son message d'erreur
type FormErrors = Partial<Record<Field, ErrorKey>>;
// Ce que le visiteur a rempli. « company_url » est un piège à robots, caché aux humains.
type ContactData = {
  name: string;
  email: string;
  need: string;
  budget: string;
  message: string;
  company_url: string;
};
// Le message affiché sous le bouton :
// "" rien, "draft" e-mail préparé, "sent" envoyé, "validation" champs à corriger, "error" échec
type Status = "" | "draft" | "sent" | "validation" | "error";

// Lit les valeurs du formulaire.
function readForm(form: HTMLFormElement): ContactData {
  const formData = new FormData(form);
  const get = (name: string) => String(formData.get(name) || "");
  return {
    name: get("name").trim(),
    email: get("email").trim(),
    need: get("need"),
    budget: get("budget"),
    message: get("message").trim(),
    company_url: get("company_url"),
  };
}

// Vérifie les champs et renvoie les erreurs trouvées (un objet vide si tout va bien).
function validate(data: ContactData, form: HTMLFormElement, language: Language): FormErrors {
  const errors: FormErrors = {};

  if (!data.name) errors.name = "requiredName";
  else if (data.name.length > 100) errors.name = "invalidName";

  // Le navigateur sait reconnaître une adresse e-mail mal écrite (typeMismatch)
  const emailInput = form.elements.namedItem("email") as HTMLInputElement;
  if (!data.email) errors.email = "requiredEmail";
  else if (data.email.length > 200 || emailInput.validity.typeMismatch) errors.email = "invalidEmail";

  const needIsValid = getNeedOptions(language).some((option) => option.value === data.need);
  if (!needIsValid) errors.need = "requiredNeed";

  if (!data.message) errors.message = "requiredMessage";
  else if (data.message.length < 20) errors.message = "shortMessage";
  else if (data.message.length > 4000) errors.message = "longMessage";

  return errors;
}

// Choisit le message d'erreur selon la réponse du serveur.
function errorFromStatus(httpStatus: number): ErrorKey {
  if (httpStatus === 400 || httpStatus === 422) return "invalid"; // données refusées
  if (httpStatus === 403) return "forbidden"; // envoi bloqué
  if (httpStatus === 429) return "rateLimited"; // trop de messages d'un coup
  if (httpStatus === 503) return "unavailable"; // service d'envoi indisponible
  return "failed";
}

// Prépare le lien « mailto: » qui ouvre un e-mail déjà rédigé.
function createMailtoUrl(data: ContactData, language: Language) {
  const text = copy[language].form.mail;
  // On affiche le libellé lisible (« Site vitrine ») plutôt que la valeur technique
  const need = getNeedOptions(language).find((option) => option.value === data.need)?.label || data.need;
  const budget =
    getBudgetOptions(language).find((option) => option.value === data.budget)?.label || data.budget;
  // En français, on met une espace avant les deux-points
  const colon = language === "fr" ? " : " : ": ";

  const lines = [
    text.greeting,
    "",
    data.message,
    "",
    `${text.need}${colon}${need}`,
    `${text.budget}${colon}${budget}`,
    `${text.name}${colon}${data.name}`,
    `${text.email}${colon}${data.email}`,
  ];
  const subject = encodeURIComponent(`${text.subject} · ${need}`);
  const body = encodeURIComponent(lines.join("\n"));
  return `mailto:${site.email}?subject=${subject}&body=${body}`;
}

export function ContactForm({ deliveryEnabled }: { deliveryEnabled: boolean }) {
  const { language } = useLanguage();
  const text = copy[language].form;
  const needOptions = getNeedOptions(language);
  const budgetOptions = getBudgetOptions(language);

  const [status, setStatus] = useState<Status>("");
  const [error, setError] = useState<ErrorKey>("failed"); // l'erreur d'envoi à afficher
  const [errors, setErrors] = useState<FormErrors>({}); // les erreurs champ par champ
  const [busy, setBusy] = useState(false); // true pendant l'envoi
  const [draft, setDraft] = useState<ContactData | null>(null); // l'e-mail préparé (mode mailto)

  // Le lien de l'e-mail préparé, recalculé si la langue change
  const mail = draft ? createMailtoUrl(draft, language) : "";

  // Le message d'erreur sous un champ, s'il y en a un
  function fieldError(field: Field) {
    const key = errors[field];
    if (!key) return null;
    return (
      <p className="field-error" id={`${field}-error`}>
        {text.errors[key]}
      </p>
    );
  }

  // Dès que le visiteur modifie un champ, on efface son erreur et le message sous le bouton.
  function clearFeedback(event: FormEvent<HTMLFormElement>) {
    const field = (event.target as HTMLInputElement).name as Field;
    if (field in errors) setErrors({ ...errors, [field]: undefined });
    if (!busy) {
      setStatus("");
      setDraft(null);
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); // le navigateur ne recharge pas la page
    if (busy) return;

    const form = event.currentTarget;
    const data = readForm(form);

    // 1. On vérifie les champs
    const newErrors = validate(data, form, language);
    setErrors(newErrors);
    setDraft(null);
    const fieldsInError = Object.keys(newErrors);
    if (fieldsInError.length > 0) {
      setStatus("validation");
      // On place le curseur dans le premier champ à corriger
      (form.elements.namedItem(fieldsInError[0]) as HTMLElement | null)?.focus();
      return;
    }
    setStatus("");

    // 2a. Sans serveur d'envoi : on ouvre la messagerie du visiteur
    if (!deliveryEnabled) {
      setDraft(data);
      setStatus("draft");
      window.location.href = createMailtoUrl(data, language);
      return;
    }

    // 2b. Avec serveur d'envoi : on envoie le message à /api/contact
    setBusy(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        setError(errorFromStatus(response.status));
        setStatus("error");
        return;
      }

      // Le serveur doit confirmer avec { ok: true }. Sinon, on ne dit pas « envoyé ».
      let confirmed = false;
      try {
        const result = await response.json();
        confirmed = result?.ok === true;
      } catch {
        confirmed = false; // la réponse n'était pas du JSON
      }
      if (!confirmed) {
        setError("failed");
        setStatus("error");
        return;
      }

      setStatus("sent");
      form.reset(); // on vide le formulaire
    } catch {
      // Pas de réponse du tout : problème de connexion
      setError("network");
      setStatus("error");
    } finally {
      setBusy(false);
    }
  }

  // Le texte du bouton
  let buttonText: string = text.prepare;
  if (deliveryEnabled) buttonText = text.send;
  if (busy) buttonText = text.busy;

  return (
    <form className="contact-form" onSubmit={submit} onChange={clearFeedback} noValidate>
      <div className="field">
        <label htmlFor="name">{text.name}</label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          required
          maxLength={100}
          placeholder={text.namePlaceholder}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
        {fieldError("name")}
      </div>

      <div className="field">
        <label htmlFor="email">{text.email}</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={200}
          placeholder={text.emailPlaceholder}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {fieldError("email")}
      </div>

      <div className="field">
        <label htmlFor="need">{text.need}</label>
        <select
          id="need"
          name="need"
          defaultValue=""
          required
          aria-invalid={Boolean(errors.need)}
          aria-describedby={errors.need ? "need-error" : undefined}
        >
          <option value="" disabled>
            {text.needPlaceholder}
          </option>
          {needOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {fieldError("need")}
      </div>

      <div className="field">
        <label htmlFor="budget">{text.budget}</label>
        <select id="budget" name="budget" defaultValue={budgetOptions[0].value}>
          {budgetOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="field full-field">
        <label htmlFor="message">{text.message}</label>
        <textarea
          id="message"
          name="message"
          required
          minLength={20}
          maxLength={4000}
          placeholder={text.messagePlaceholder}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {fieldError("message")}
      </div>

      {/* Piège à robots : caché aux visiteurs. Si ce champ est rempli, le serveur ignore le message. */}
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="company_url">{text.honeypot}</label>
        <input id="company_url" name="company_url" tabIndex={-1} autoComplete="off" />
      </div>

      <p className="full-field form-note">
        {text.privacy}
        {!deliveryEnabled && ` ${text.mailtoNote}`}
      </p>

      <button className="button" type="submit" disabled={busy}>
        {buttonText}
      </button>
      <span className="hand">{text.hand}</span>

      {/* Le message sous le bouton (lu à voix haute par les lecteurs d'écran grâce à role="status") */}
      {status && (
        <div className="full-field form-status" role="status">
          {status === "error" ? text.errors[error] : text[status]}
          {status === "draft" && mail && (
            <>
              {" "}
              <a className="text-link" href={mail}>
                {text.openDraft}
              </a>
              .
            </>
          )}
        </div>
      )}
    </form>
  );
}
