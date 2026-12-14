import { useAuth } from "@swiftgomaapp/client/react";
import { Redirect } from "expo-router";
import type { ReactNode } from "react";

import { LoadingScreen } from "@/shared/ui/loading-screen";

export function AuthGuard({ children }: { children: ReactNode }) {
  const { isLoading, isAuthenticated } = useAuth();

  if (isLoading) return <LoadingScreen />;
  if (!isAuthenticated) return <Redirect href="/login" />;
  return children;
}
