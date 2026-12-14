import * as Network from "expo-network";

export const SPLASH_ANIMATION_MS = 2200;
export const SPLASH_HOLD_AFTER_ANIMATION_MS = 700;
export const RETRY_MIN_MS = 800;

export type ConnectionStatus = "checking" | "online" | "offline";

export interface SplashViewState {
  tagline: string;
  status: ConnectionStatus;
  retrying: boolean;
  offline: typeof offlineContent;
  retry: () => void;
}

export const splashContent = {
  tagline: "Application vendeurs",
};

export const offlineContent = {
  title: "Impossible de joindre SwiftGoma",
  message:
    "Nous n'avons pas pu nous connecter. Vérifiez votre connexion internet et réessayez. Si le problème persiste, contactez notre équipe d'assistance.",
  retry: "Réessayer",
};

function isOnline(state: Network.NetworkState): boolean {
  return state.isConnected !== false && state.isInternetReachable !== false;
}

export async function hasInternet(): Promise<boolean> {
  try {
    return isOnline(await Network.getNetworkStateAsync());
  } catch {
    return true;
  }
}

export function onInternetRestored(onRestored: () => void): () => void {
  const subscription = Network.addNetworkStateListener((state) => {
    if (isOnline(state)) onRestored();
  });
  return () => subscription.remove();
}

export function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
