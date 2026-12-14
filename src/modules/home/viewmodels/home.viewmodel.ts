import { useRouter } from "expo-router";
import { useCallback } from "react";

import { homeContent } from "../models/home.model";

export function useHomeViewModel() {
  const router = useRouter();

  const goToLogin = useCallback(() => {
    router.push("/login");
  }, [router]);

  return { loginLabel: homeContent.loginLabel, goToLogin };
}
