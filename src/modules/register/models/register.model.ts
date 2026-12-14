export type SignUpMethod = "email" | "google" | "apple";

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
  loading: {
    creating: "Création du compte…",
    verifying: "Vérification de l’e-mail…",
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

export function defaultBirthDate(today: Date = new Date()): Date {
  return new Date(today.getFullYear() - 25, 0, 1);
}

export function toIsoDate(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}
