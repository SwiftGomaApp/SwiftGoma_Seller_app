export type SignUpMethod = "email" | "google" | "apple";

/** Minimum age to open a seller account (SwiftGoma doc: 18 for every role). */
export const MIN_AGE = 18;

export const registerContent = {
  title: "Créer un compte",
  description:
    "Ouvrez votre boutique et vendez à tout Goma depuis votre téléphone.",
  google: "Continuer avec Google",
  apple: "Continuer avec Apple",
  email: "Continuer avec l’e-mail",
  or: "ou",
  haveAccount: "Déjà un compte ? ",
  login: "Se connecter",
  sheet: {
    titles: {
      email: "Continuer avec l’e-mail",
      google: "Continuer avec Google",
      apple: "Continuer avec Apple",
    } satisfies Record<SignUpMethod, string>,
    descriptions: {
      email: "Créez votre compte vendeur en quelques secondes.",
      social: "Encore une étape avant de créer votre compte.",
    },
    nameLabel: "Nom complet",
    namePlaceholder: "Ex. Amani Kahindo",
    emailLabel: "Adresse e-mail",
    emailPlaceholder: "nom@exemple.com",
    birthDateLabel: "Date de naissance",
    birthDatePlaceholder: "Sélectionner",
    minAgeError: `Vous devez avoir au moins ${MIN_AGE} ans pour vendre sur SwiftGoma.`,
    terms: {
      before: "J’accepte les ",
      terms: "Conditions vendeur",
      middle: " et la ",
      privacy: "Politique de confidentialité",
      after: " de SwiftGoma.",
    },
    submit: "Continuer",
  },
  verifyEmail: {
    title: "Vérifiez votre e-mail",
    resend: "Renvoyer le code",
    message: (email: string) =>
      `Saisissez le code à 6 chiffres envoyé à ${email}.`,
  },
};

export function isValidName(name: string): boolean {
  return name.trim().length >= 2;
}

export function ageOn(birthDate: Date, today: Date = new Date()): number {
  let age = today.getFullYear() - birthDate.getFullYear();
  const beforeBirthday =
    today.getMonth() < birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() &&
      today.getDate() < birthDate.getDate());
  if (beforeBirthday) age -= 1;
  return age;
}

export function isOldEnough(birthDate: Date): boolean {
  return ageOn(birthDate) >= MIN_AGE;
}

/** Where the date picker starts when nothing is chosen yet. */
export function defaultBirthDate(today: Date = new Date()): Date {
  return new Date(today.getFullYear() - 25, 0, 1);
}
