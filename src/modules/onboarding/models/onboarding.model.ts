import { Storage } from "expo-sqlite/kv-store";

const SEEN_KEY = "onboarding.seen";

export type OnboardingIllustration = "shop" | "delivery" | "payout";

export interface OnboardingSlide {
  key: OnboardingIllustration;
  title: string;
  description: string;
}

export const onboardingSlides: OnboardingSlide[] = [
  {
    key: "shop",
    title: "Ouvrez votre boutique à Goma",
    description:
      "Créez votre boutique en quelques minutes et publiez vos produits avec photos, prix et stock.",
  },
  {
    key: "delivery",
    title: "Livrez ou faites retirer, à vous de choisir",
    description:
      "Livrez avec vos propres livreurs, ou laissez l’acheteur venir chercher sa commande en boutique.",
  },
  {
    key: "payout",
    title: "Soyez payé par mobile money",
    description:
      "SwiftGoma garde l’argent en sécurité et vous le verse sur M-Pesa, Airtel Money ou Orange Money dès la livraison.",
  },
];

export const onboardingLabels = {
  next: "Suivant",
  start: "Commencer",
};

export function hasSeenOnboarding(): boolean {
  try {
    return Storage.getItemSync(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

export function markOnboardingSeen(): void {
  try {
    Storage.setItemSync(SEEN_KEY, "1");
  } catch {
  }
}
