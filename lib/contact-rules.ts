// La règle du champ « E-mail ou téléphone » du formulaire de contact.
// Elle sert à la fois dans le formulaire (components/contact/contact-form.tsx)
// et sur le serveur (app/api/contact/route.ts), pour que les deux vérifient la même chose.

// Une adresse e-mail : quelque chose@quelque.chose, sans espace
export function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

// Un numéro de téléphone : chiffres, espaces, +, points, tirets et parenthèses,
// avec au moins 8 chiffres (ex. +229 01 99 52 65 11)
export function isPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  return /^\+?[\d\s.\-()]+$/.test(value) && digits.length >= 8 && digits.length <= 15;
}

// Le champ est valide si c'est un e-mail OU un numéro de téléphone (200 caractères au plus)
export function isValidContact(value: string) {
  return value.length <= 200 && !/[\r\n]/.test(value) && (isEmail(value) || isPhone(value));
}
