// Le serveur qui reçoit le formulaire de contact (adresse : /api/contact).
//
// Le formulaire (components/contact/contact-form.tsx) envoie ici le message du visiteur.
// On le vérifie, puis on le transmet à Formspree, un service qui l'envoie par e-mail.
// L'adresse Formspree est dans la variable d'environnement FORMSPREE_ENDPOINT (réglée sur Vercel).
//
// Réponses possibles : { ok: true } si tout va bien, sinon { error: "…" } avec un code :
// 400 données invalides · 403 origine refusée · 413 trop long · 415 mauvais format
// 429 trop de tentatives · 502 échec de Formspree · 503 envoi non configuré
import { NextResponse } from "next/server";
import { isEmail, isValidContact } from "@/lib/contact-rules";
export const runtime = "nodejs";

// Petite aide : renvoie une erreur au formulaire
function fail(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export async function POST(request: Request) {
  // 1. L'envoi est-il configuré ? (adresse Formspree présente et bien formée)
  const endpoint = process.env.FORMSPREE_ENDPOINT?.trim();
  const endpointIsValid = endpoint && /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint);
  if (!endpoint || !endpointIsValid) {
    return fail("Envoi non configuré. Utilisez le lien e-mail direct.", 503);
  }

  // 2. La demande vient-elle bien de notre site ?
  const origin = new URL(request.url).origin;
  if (request.headers.get("origin") !== origin) {
    return fail("Origine non autorisée.", 403);
  }

  // 3. Le contenu est-il du JSON, et pas trop long ?
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return fail("Format invalide.", 415);
  }
  const raw = await request.text();
  if (raw.length > 12000) {
    return fail("Message trop long.", 413);
  }

  // 4. On transforme le texte reçu en objet
  let data: Record<string, unknown>;
  try {
    data = JSON.parse(raw);
  } catch {
    return fail("Requête invalide.", 400);
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return fail("Requête invalide.", 400);
  }

  // 5. Le piège à robots : un humain ne voit pas ce champ, donc il reste vide
  if (data.company_url) {
    return fail("Requête refusée.", 400);
  }

  // 6. On lit chaque champ (texte vide s'il manque)
  const read = (key: string) => (typeof data[key] === "string" ? (data[key] as string).trim() : "");
  const name = read("name");
  const contact = read("contact"); // un e-mail ou un numéro de téléphone
  const message = read("message");

  // 7. On vérifie les champs (les mêmes règles que dans le formulaire)
  const nameIsValid = name !== "" && name.length <= 100;
  const contactIsValid = isValidContact(contact);
  const messageIsValid = message.length >= 20 && message.length <= 4000;
  if (!nameIsValid || !contactIsValid || !messageIsValid) {
    return fail("Vérifiez vos coordonnées et écrivez un message d’au moins 20 caractères.", 400);
  }
  // Si le contact est un e-mail, on l'envoie aussi dans « email » : Formspree s'en sert
  // pour qu'un simple « Répondre » réponde directement au visiteur.
  const email = isEmail(contact) ? contact : undefined;

  // 8. On transmet le message à Formspree
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Referer: `${origin}/contact`,
      },
      body: JSON.stringify({ name, contact, email, message, subject: `Message Dicode · ${name}` }),
      redirect: "error",
      signal: AbortSignal.timeout(10000), // on abandonne après 10 secondes
    });

    if (response.status === 429) {
      return fail("Trop de tentatives. Réessayez plus tard.", 429);
    }
    if (!response.ok) {
      console.error("Formspree HTTP error:", response.status);
      throw new Error("Formspree request failed");
    }

    // 9. Formspree confirme l'envoi avec un champ « next ». Sans lui, on considère que c'est un échec.
    const result: unknown = await response.json();
    const confirmed =
      result !== null &&
      typeof result === "object" &&
      !Array.isArray(result) &&
      !("error" in result) &&
      !("errors" in result) &&
      "next" in result &&
      typeof result.next === "string";
    if (!confirmed) {
      throw new Error("Unconfirmed Formspree submission");
    }

    return NextResponse.json({ ok: true });
  } catch {
    return fail("L’envoi a échoué. Réessayez ou utilisez l’adresse e-mail directe.", 502);
  }
}
