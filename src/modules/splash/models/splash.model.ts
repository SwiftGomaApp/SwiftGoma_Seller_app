import * as Network from "expo-network";

import { client } from "@/core/api";

export const SPLASH_ANIMATION_MS = 2200;
export const SPLASH_HOLD_AFTER_ANIMATION_MS = 700;
export const RETRY_MIN_MS = 800;
export const SERVER_CHECK_TIMEOUT_MS = 10_000;

export type ConnectionStatus =
  "checking" | "online" | "offline" | "server-down";

export type ConnectionProblemContent = {
  title: string;
  message: string;
  retry: string;
};

export interface SplashViewState {
  tagline: string;
  status: ConnectionStatus;
  retrying: boolean;
  offline: ConnectionProblemContent;
  serverDown: ConnectionProblemContent;
  retry: () => void;
}

export const splashContent = {
  tagline: "Application vendeurs",
};

export const offlineContent: ConnectionProblemContent = {
  title: "Pas de connexion internet",
  message:
    "Vérifiez que le Wi-Fi ou les données mobiles sont activés, puis réessayez.",
  retry: "Réessayer",
};

export const serverDownContent: ConnectionProblemContent = {
  title: "Impossible de joindre SwiftGoma",
  message:
    "Le service est momentanément indisponible. Réessayez dans quelques instants.",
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

export async function isServerReachable(): Promise<boolean> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<boolean>((resolve) => {
    timer = setTimeout(() => resolve(false), SERVER_CHECK_TIMEOUT_MS);
  });
  const check = client.health.check().then(
    () => true,
    () => false,
  );
  try {
    return await Promise.race([check, timeout]);
  } finally {
    clearTimeout(timer);
  }
}

export async function checkConnection(): Promise<
  Exclude<ConnectionStatus, "checking">
> {
  if (!(await hasInternet())) return "offline";
  return (await isServerReachable()) ? "online" : "server-down";
}

export function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
