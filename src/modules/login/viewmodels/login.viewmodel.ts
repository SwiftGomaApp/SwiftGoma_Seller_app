import { useRouter } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";

import { SHEET_CLOSE_MS } from "@/shared/ui/sheet";
import { isValidEmail } from "@/shared/utils/validation";

import {
  isValidPassword,
  loginContent,
  type EmailLoginMode,
} from "../models/login.model";

export function useLoginViewModel() {
  const router = useRouter();
  const [isSheetOpen, setSheetOpen] = useState(false);
  const [mode, setMode] = useState<EmailLoginMode>("code");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [isOtpOpen, setOtpOpen] = useState(false);
  const otpTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (otpTimer.current) clearTimeout(otpTimer.current);
    },
    [],
  );

  const toggleMode = useCallback(() => {
    setMode((m) => (m === "code" ? "password" : "code"));
    setPassword("");
    setPasswordVisible(false);
  }, []);

  const canSubmit =
    isValidEmail(email) && (mode === "code" || isValidPassword(password));

  const submit = useCallback(() => {
    if (!canSubmit) return;
    setSheetOpen(false);
    // No server yet: sending the code and checking the password come later.
    if (mode === "code") {
      otpTimer.current = setTimeout(() => setOtpOpen(true), SHEET_CLOSE_MS);
    }
  }, [canSubmit, mode]);

  const verifyCode = useCallback((_code: string) => {
    // No server yet: any 6-digit code is accepted.
    setOtpOpen(false);
  }, []);

  const resendCode = useCallback(() => {
    // No server yet: sending the code again comes later.
  }, []);

  const signInWithGoogle = useCallback(() => {
    // Google sign-in comes with the server.
  }, []);

  const signInWithApple = useCallback(() => {
    // Apple sign-in comes with the server.
  }, []);

  const forgotPassword = useCallback(() => {
    // Password reset comes with the server.
  }, []);

  const goToRegister = useCallback(() => {
    router.push("/register");
  }, [router]);

  return {
    content: loginContent,
    isSheetOpen,
    setSheetOpen,
    openSheet: () => setSheetOpen(true),
    mode,
    toggleMode,
    email,
    setEmail,
    password,
    setPassword,
    passwordVisible,
    togglePasswordVisible: () => setPasswordVisible((v) => !v),
    canSubmit,
    submit,
    isOtpOpen,
    setOtpOpen,
    verifyCode,
    resendCode,
    signInWithGoogle,
    signInWithApple,
    goToRegister,
    forgotPassword,
  };
}
