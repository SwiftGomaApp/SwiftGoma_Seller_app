import { useAuth } from "@swiftgomaapp/client/react";
import { useRouter } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";

import {
  checkConnection,
  offlineContent,
  onInternetRestored,
  RETRY_MIN_MS,
  serverDownContent,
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
  const { isLoading: isAuthLoading, isAuthenticated } = useAuth();

  useEffect(() => {
    let cancelled = false;
    const result = checkConnection();
    const timer = setTimeout(async () => {
      const next = await result;
      if (!cancelled) setStatus(next);
    }, SPLASH_ANIMATION_MS + SPLASH_HOLD_AFTER_ANIMATION_MS);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (status !== "offline") return;
    let cancelled = false;
    const unsubscribe = onInternetRestored(async () => {
      const next = await checkConnection();
      if (!cancelled) setStatus(next);
    });
    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, [status]);

  const retry = useCallback(async () => {
    if (retryingRef.current) return;
    retryingRef.current = true;
    setRetrying(true);
    const [next] = await Promise.all([checkConnection(), wait(RETRY_MIN_MS)]);
    retryingRef.current = false;
    setRetrying(false);
    setStatus(next);
  }, []);

  useEffect(() => {
    if (status !== "online" || isAuthLoading) return;
    router.replace(isAuthenticated ? "/home" : "/login");
  }, [status, isAuthLoading, isAuthenticated, router]);

  return {
    tagline: splashContent.tagline,
    status,
    retrying,
    offline: offlineContent,
    serverDown: serverDownContent,
    retry,
  };
}
