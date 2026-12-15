import { useAuth } from "@swiftgomaapp/client/react";
import { useCallback, useState } from "react";

import { client } from "@/core/api";
import { LOADING_MIN_MS } from "@/shared/ui/loading-screen";
import { wait } from "@/shared/utils/wait";

import { homeContent, initials } from "../models/home.model";

export function useHomeViewModel() {
  const { user } = useAuth();
  const [isLoggingOut, setLoggingOut] = useState(false);
  const [isLogoutConfirmOpen, setLogoutConfirmOpen] = useState(false);
  const [isAccountOpen, setAccountOpen] = useState(false);
  const [isNotificationsOpen, setNotificationsOpen] = useState(false);

  const askLogout = useCallback(() => setLogoutConfirmOpen(true), []);
  const cancelLogout = useCallback(() => setLogoutConfirmOpen(false), []);

  const logout = useCallback(async () => {
    setLogoutConfirmOpen(false);
    setLoggingOut(true);
    await wait(LOADING_MIN_MS);
    await client.auth.logout();
  }, []);

  return {
    content: homeContent,
    user,
    initials: user ? initials(user.name) : "",
    askLogout,
    cancelLogout,
    logout,
    isLoggingOut,
    isLogoutConfirmOpen,
    isAccountOpen,
    setAccountOpen,
    isNotificationsOpen,
    setNotificationsOpen,
  };
}
