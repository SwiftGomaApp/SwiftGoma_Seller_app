import type { UserStatus } from "@swiftgomaapp/client";

export const homeContent = {
  account: "Compte",
  notifications: "Notifications",
  logout: "Se déconnecter",
  loggingOut: "Déconnexion…",
  logoutConfirm: {
    title: "Se déconnecter ?",
    message: "Vous devrez vous reconnecter pour gérer votre boutique.",
    cancel: "Annuler",
    confirm: "Se déconnecter",
  },
  greeting: (name: string) => `Bonjour, ${firstName(name)}`,
  status: {
    pending: "En attente de validation",
    active: "Compte actif",
    suspended: "Compte suspendu",
    banned: "Compte banni",
  } satisfies Record<UserStatus, string>,
};

export function firstName(name: string): string {
  return name.trim().split(/\s+/)[0] ?? "";
}

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const letters = parts.length > 1 ? [parts[0], parts.at(-1)] : parts;
  return letters
    .map((part) => part?.charAt(0) ?? "")
    .join("")
    .toUpperCase();
}
