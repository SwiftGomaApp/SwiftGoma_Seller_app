import { isApiError } from "@swiftgomaapp/client";
import { useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { Alert } from "react-native";

import { client } from "@/core/api";
import { LOADING_MIN_MS } from "@/shared/ui/loading-screen";
import { SHEET_CLOSE_MS } from "@/shared/ui/sheet";
import { getErrorMessage } from "@/shared/utils/api-error";
import { isValidEmail } from "@/shared/utils/validation";
import { wait } from "@/shared/utils/wait";

import {
  isValidPassword,
  loginContent,
  PASSWORD_LOGIN_ENABLED,
  type EmailLoginMode,
} from "../models/login.model";

export function useLoginViewModel() {
  const router = useRouter();
  const [isSheetOpen, setSheetOpen] = useState(false);
  const [mode, setMode] = useState<EmailLoginMode>("code");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [isSending, setSending] = useState(false);
  const [isOtpOpen, setOtpOpen] = useState(false);
  const [isVerifying, setVerifying] = useState(false);
  const [otpError, setOtpError] = useState<string | null>(null);

  const toggleMode = useCallback(() => {
    setMode((m) => (m === "code" ? "password" : "code"));
    setPassword("");
    setPasswordVisible(false);
  }, []);

  const canSubmit =
    isValidEmail(email) &&
    (mode === "code" || isValidPassword(password)) &&
    !isSending;

  const submit = useCallback(async () => {
    if (!canSubmit) return;
    if (mode === "password") {
      setSheetOpen(false);
      return;
    }
    setSheetOpen(false);
    setSending(true);
    const shownLongEnough = wait(Math.max(SHEET_CLOSE_MS, LOADING_MIN_MS));
    try {
      await client.auth.requestLoginCode({ email: email.trim() });
      await shownLongEnough;
      setOtpError(null);
      setOtpOpen(true);
    } catch (error) {
      await shownLongEnough;
      Alert.alert(getErrorMessage(error));
    } finally {
      setSending(false);
    }
  }, [canSubmit, mode, email]);

  const verifyCode = useCallback(
    async (code: string) => {
      setVerifying(true);
      setOtpError(null);
      const shownLongEnough = wait(LOADING_MIN_MS);
      try {
        await client.auth.verifyLoginCode({ email: email.trim(), code });
        await shownLongEnough;
        setOtpOpen(false);
        router.replace("/home");
      } catch (error) {
        await shownLongEnough;
        if (isApiError(error) && error.code === "ACCOUNT_APP_MISMATCH") {
          setOtpOpen(false);
          router.replace("/seller-only");
          return;
        }
        setOtpError(getErrorMessage(error));
        setVerifying(false);
      }
    },
    [email, router],
  );

  const resendCode = useCallback(async () => {
    setOtpError(null);
    try {
      await client.auth.requestLoginCode({ email: email.trim() });
    } catch (error) {
      setOtpError(getErrorMessage(error));
    }
  }, [email]);

  const signInWithGoogle = useCallback(() => {}, []);

  const signInWithApple = useCallback(() => {}, []);

  const forgotPassword = useCallback(() => {}, []);

  const goToRegister = useCallback(() => {
    router.push("/register");
  }, [router]);

  return {
    content: loginContent,
    isSheetOpen,
    setSheetOpen,
    openSheet: () => setSheetOpen(true),
    mode,
    canUsePassword: PASSWORD_LOGIN_ENABLED,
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
    isVerifying,
    isBusy: isSending || isVerifying,
    busyLabel: isVerifying
      ? loginContent.loading.verifying
      : loginContent.loading.sendingCode,
    otpError,
    verifyCode,
    resendCode,
    signInWithGoogle,
    signInWithApple,
    goToRegister,
    forgotPassword,
  };
}
