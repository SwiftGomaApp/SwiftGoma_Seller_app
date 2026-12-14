import { useRouter } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";

import { SHEET_CLOSE_MS } from "@/shared/ui/sheet";
import { isValidEmail } from "@/shared/utils/validation";

import {
  isOldEnough,
  isValidName,
  registerContent,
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
  const [isOtpOpen, setOtpOpen] = useState(false);
  const otpTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (otpTimer.current) clearTimeout(otpTimer.current);
    },
    [],
  );

  const openSheet = useCallback((next: SignUpMethod) => {
    setMethod(next);
    setSheetOpen(true);
  }, []);

  const tooYoung = birthDate !== null && !isOldEnough(birthDate);
  const identityOk =
    method !== "email" || (isValidName(name) && isValidEmail(email));
  const canSubmit =
    identityOk && birthDate !== null && !tooYoung && acceptedTerms;

  const submit = useCallback(() => {
    if (!canSubmit) return;
    setSheetOpen(false);
    // No server yet: Google / Apple sign-in and sending the code come later.
    if (method === "email") {
      otpTimer.current = setTimeout(() => setOtpOpen(true), SHEET_CLOSE_MS);
    }
  }, [canSubmit, method]);

  // Sign-up is opened from login: go back to it instead of stacking a new one.
  const goToLogin = useCallback(() => {
    if (router.canGoBack()) router.back();
    else router.replace("/login");
  }, [router]);

  const resendEmailCode = useCallback(() => {
    // No server yet: sending the code again comes later.
  }, []);

  const verifyEmailCode = useCallback((_code: string) => {
    // No server yet: any 6-digit code is accepted.
    setOtpOpen(false);
  }, []);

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
    verifyEmailCode,
    resendEmailCode,
    goToLogin,
  };
}
