import { useRouter } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";

import { hasSeenOnboarding } from "@/modules/onboarding/models/onboarding.model";

import {
  hasInternet,
  offlineContent,
  onInternetRestored,
  RETRY_MIN_MS,
  SPLASH_ANIMATION_MS,
  SPLASH_HOLD_AFTER_ANIMATION_MS,
  splashContent,
  wait,
  type ConnectionStatus,
  type SplashViewState,
} from "../models/splash.model";

export function useSplashViewModel(): SplashViewState {
  const [status, setStatus] = useState<ConnectionStatus>("checking");
  const [retrying, setRetrying] = useState(false);
  const retryingRef = useRef(false);
  const router = useRouter();

  useEffect(() => {
    let cancelled = false;
    const online = hasInternet();
    const timer = setTimeout(async () => {
      const ok = await online;
      if (!cancelled) setStatus(ok ? "online" : "offline");
    }, SPLASH_ANIMATION_MS + SPLASH_HOLD_AFTER_ANIMATION_MS);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (status !== "offline") return;
    return onInternetRestored(() => setStatus("online"));
  }, [status]);

  const retry = useCallback(async () => {
    if (retryingRef.current) return;
    retryingRef.current = true;
    setRetrying(true);
    const [ok] = await Promise.all([hasInternet(), wait(RETRY_MIN_MS)]);
    retryingRef.current = false;
    setRetrying(false);
    if (ok) setStatus("online");
  }, []);

  useEffect(() => {
    if (status === "online")
      router.replace(hasSeenOnboarding() ? "/home" : "/onboarding");
  }, [status, router]);

  return {
    tagline: splashContent.tagline,
    status,
    retrying,
    offline: offlineContent,
    retry,
  };
}
