import { useRef, useState } from "react";
import {
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
  type TextInputInstance,
} from "react-native";

import { useThemeColors } from "@/core/theme";
import { useResendCooldown } from "@/shared/hooks/use-resend-cooldown";

import { DialogCard } from "./dialog-card";

export type OtpDialogProps = {
  visible: boolean;
  title: string;
  message?: string;
  codeLength?: number;
  cancelLabel: string;
  verifyLabel: string;
  resendLabel?: string;
  resendCooldownSeconds?: number;
  loading?: boolean;
  error?: string | null;
  onCancel: () => void;
  onVerify: (code: string) => void;
  onResend?: () => void;
  autoSubmit?: boolean;
  format?: "digits" | "text";
  placeholder?: string;
  alternateLabel?: string;
  onAlternate?: () => void;
};

export function OtpDialog({
  visible,
  title,
  message,
  codeLength = 6,
  cancelLabel,
  verifyLabel,
  resendLabel,
  resendCooldownSeconds = 30,
  loading = false,
  error,
  onCancel,
  onVerify,
  onResend,
  autoSubmit = true,
  format = "digits",
  placeholder,
  alternateLabel,
  onAlternate,
}: OtpDialogProps) {
  const colors = useThemeColors();
  const [code, setCode] = useState("");
  const [wasVisible, setWasVisible] = useState(visible);
  const [cooldown, restartCooldown] = useResendCooldown(
    visible,
    resendCooldownSeconds,
  );
  const inputRef = useRef<TextInputInstance>(null);

  const focusInput = () => {
    const input = inputRef.current;
    if (!input) return;
    if (input.isFocused()) input.blur();
    input.focus();
  };

  const [wasFormat, setWasFormat] = useState(format);
  if (format !== wasFormat) {
    setWasFormat(format);
    setCode("");
  }

  if (visible !== wasVisible) {
    setWasVisible(visible);
    if (visible) setCode("");
  }

  const handleChangeText = (raw: string) => {
    const digits = (
      format === "text"
        ? raw.toUpperCase().replace(/[^A-Z0-9]/g, "")
        : raw.replace(/\D/g, "")
    ).slice(0, codeLength);
    const justCompleted =
      digits.length === codeLength && code.length < codeLength;
    setCode(digits);
    if (autoSubmit && justCompleted && !loading) onVerify(digits);
  };

  const handleResend = () => {
    if (cooldown > 0 || !onResend) return;
    restartCooldown();
    onResend();
  };

  return (
    <DialogCard
      visible={visible}
      title={title}
      message={message}
      onRequestClose={loading ? undefined : onCancel}
      dismissible={false}
      onShow={() => setTimeout(focusInput, Platform.OS === "android" ? 150 : 0)}
      buttons={[
        {
          label: cancelLabel,
          variant: "cancel",
          onPress: onCancel,
          disabled: loading,
        },
        {
          label: verifyLabel,
          variant: "default",
          disabled: code.length !== codeLength,
          loading,
          onPress: () => onVerify(code),
        },
      ]}
    >
      {format === "text" ? (
        <TextInput
          ref={inputRef}
          value={code}
          onChangeText={handleChangeText}
          autoCapitalize="characters"
          autoCorrect={false}
          autoComplete="off"
          autoFocus
          maxLength={codeLength}
          editable={!loading}
          placeholder={placeholder}
          placeholderTextColor={colors.mutedForeground}
          className={`mt-[16px] h-[48px] rounded-[10px] border bg-background px-4 text-center font-sans-semibold text-[18px] tracking-[2px] text-foreground ${
            error ? "border-destructive" : "border-input"
          }`}
        />
      ) : (
        <>
          <Pressable
            accessibilityRole="none"
            onPress={focusInput}
            className="mt-[16px] flex-row justify-center gap-[6px]"
          >
            {Array.from({ length: codeLength }, (_, index) => (
              <View
                key={index}
                className={`h-[44px] w-[36px] items-center justify-center rounded-[8px] border bg-background ${
                  error
                    ? "border-destructive"
                    : index === code.length
                      ? "border-primary"
                      : "border-input"
                }`}
              >
                <Text className="font-sans-semibold text-[18px] text-foreground">
                  {code[index] ?? ""}
                </Text>
              </View>
            ))}
          </Pressable>

          <TextInput
            ref={inputRef}
            value={code}
            onChangeText={handleChangeText}
            keyboardType="number-pad"
            maxLength={codeLength}
            textContentType="oneTimeCode"
            autoComplete="one-time-code"
            editable={!loading}
            style={{ position: "absolute", opacity: 0, height: 1, width: 1 }}
          />
        </>
      )}

      {error ? (
        <Text className="mt-[8px] text-center font-sans text-[12px] text-destructive">
          {error}
        </Text>
      ) : null}

      {alternateLabel && onAlternate ? (
        <Pressable
          accessibilityRole="button"
          onPress={onAlternate}
          disabled={loading}
          hitSlop={8}
          className="mt-[16px] items-center"
        >
          <Text className="font-sans-medium text-[13px] text-primary">
            {alternateLabel}
          </Text>
        </Pressable>
      ) : null}

      {resendLabel && onResend ? (
        <Pressable
          onPress={handleResend}
          disabled={cooldown > 0}
          hitSlop={8}
          className="mt-[16px] items-center"
        >
          <Text
            className={`font-sans-medium text-[13px] ${
              cooldown > 0 ? "text-muted-foreground" : "text-primary"
            }`}
          >
            {cooldown > 0 ? `${resendLabel} (${cooldown}s)` : resendLabel}
          </Text>
        </Pressable>
      ) : null}
    </DialogCard>
  );
}
