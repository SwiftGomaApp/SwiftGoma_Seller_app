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
  isOldEnough,
  isValidName,
  registerContent,
  toIsoDate,
  type SignUpMethod,
} from "../models/register.model";

export function useRegisterViewModel() {
  const router = useRouter();
  const [method, setMethod] = useState<SignUpMethod>("email");
  const [isSheetOpen, setSheetOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [birthDate, setBirthDate] = useState<Date | null>(null);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [isSending, setSending] = useState(false);
  const [isOtpOpen, setOtpOpen] = useState(false);
  const [isVerifying, setVerifying] = useState(false);
  const [otpError, setOtpError] = useState<string | null>(null);

  const openSheet = useCallback((next: SignUpMethod) => {
    setMethod(next);
    setSheetOpen(true);
  }, []);

  const tooYoung = birthDate !== null && !isOldEnough(birthDate);
  const identityOk =
    method !== "email" || (isValidName(name) && isValidEmail(email));
  const canSubmit =
    identityOk &&
    birthDate !== null &&
    !tooYoung &&
    acceptedTerms &&
    !isSending;

  const submit = useCallback(async () => {
    if (!canSubmit || birthDate === null) return;
    if (method !== "email") {
      setSheetOpen(false);
      return;
    }
    setSheetOpen(false);
    setSending(true);
    const shownLongEnough = wait(Math.max(SHEET_CLOSE_MS, LOADING_MIN_MS));
    try {
      await client.auth.register({
        name: name.trim(),
        email: email.trim(),
        dateOfBirth: toIsoDate(birthDate),
        acceptTerms: true,
      });
      await shownLongEnough;
      setOtpError(null);
      setOtpOpen(true);
    } catch (error) {
      await shownLongEnough;
      Alert.alert(getErrorMessage(error));
    } finally {
      setSending(false);
    }
  }, [canSubmit, birthDate, method, name, email]);

  const goToLogin = useCallback(() => {
    if (router.canGoBack()) router.back();
    else router.replace("/login");
  }, [router]);

  const resendEmailCode = useCallback(async () => {
    setOtpError(null);
    try {
      await client.auth.resendVerificationCode({ email: email.trim() });
    } catch (error) {
      setOtpError(getErrorMessage(error));
    }
  }, [email]);

  const verifyEmailCode = useCallback(
    async (code: string) => {
      setVerifying(true);
      setOtpError(null);
      const shownLongEnough = wait(LOADING_MIN_MS);
      try {
        await client.auth.verifyEmail({ email: email.trim(), code });
        await shownLongEnough;
        setOtpOpen(false);
        router.replace("/home");
      } catch (error) {
        await shownLongEnough;
        setOtpError(getErrorMessage(error));
        setVerifying(false);
      }
    },
    [email, router],
  );

  return {
    content: registerContent,
    method,
    isSheetOpen,
    setSheetOpen,
    openSheet,
    name,
    setName,
    email,
    setEmail,
    birthDate,
    setBirthDate,
    birthDateError: tooYoung ? registerContent.sheet.minAgeError : null,
    acceptedTerms,
    setAcceptedTerms,
    canSubmit,
    submit,
    isOtpOpen,
    setOtpOpen,
    isVerifying,
    isBusy: isSending || isVerifying,
    busyLabel: isVerifying
      ? registerContent.loading.verifying
      : registerContent.loading.creating,
    otpError,
    verifyEmailCode,
    resendEmailCode,
    goToLogin,
  };
}
