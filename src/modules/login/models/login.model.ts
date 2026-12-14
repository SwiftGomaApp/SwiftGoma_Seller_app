export type EmailLoginMode = "code" | "password";

export const PASSWORD_LOGIN_ENABLED = false;

export const loginContent = {
  title: "Se connecter",
  description:
    "Content de vous revoir. Gérez votre boutique où que vous soyez.",
  google: "Continuer avec Google",
  apple: "Continuer avec Apple",
  email: "Continuer avec l’e-mail",
  or: "ou",
  noAccount: "Pas encore de compte ? ",
  register: "Créer un compte",
  sheet: {
    title: "Se connecter avec l’e-mail",
    descriptions: {
      code: "Nous vous enverrons un code de connexion.",
      password: "Saisissez votre e-mail et votre mot de passe.",
    } satisfies Record<EmailLoginMode, string>,
    emailLabel: "Adresse e-mail",
    emailPlaceholder: "nom@exemple.com",
    passwordLabel: "Mot de passe",
    passwordPlaceholder: "Votre mot de passe",
    forgotPassword: "Mot de passe oublié ?",
    showPassword: "Afficher le mot de passe",
    hidePassword: "Masquer le mot de passe",
    submit: {
      code: "Recevoir un code",
      password: "Se connecter",
    } satisfies Record<EmailLoginMode, string>,
    switchTo: {
      code: "Utiliser un mot de passe",
      password: "Recevoir un code par e-mail",
    } satisfies Record<EmailLoginMode, string>,
  },
  code: {
    title: "Code de connexion",
    message: (email: string) =>
      `Saisissez le code à 6 chiffres envoyé à ${email}.`,
    resend: "Renvoyer le code",
  },
  loading: {
    sendingCode: "Envoi du code…",
    verifying: "Connexion…",
  },
};

export function isValidPassword(password: string): boolean {
  return password.length > 0;
}
