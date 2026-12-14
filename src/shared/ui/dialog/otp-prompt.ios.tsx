import {
  Alert,
  Host,
  Button as SwiftButton,
  Text as SwiftText,
  TextField as SwiftTextField,
  useNativeState,
} from "@expo/ui/swift-ui";
import {
  disabled as disabledModifier,
  frame,
  keyboardType,
  textContentType,
  textInputAutocapitalization,
  tint,
} from "@expo/ui/swift-ui/modifiers";
import { useRef, useState } from "react";

import { useThemeColors } from "@/core/theme";
import { useResendCooldown } from "@/shared/hooks/use-resend-cooldown";

import type { OtpPromptProps } from "./otp-prompt.types";

const RESEND_COOLDOWN_SECONDS = 30;
const CLOSE_SETTLE_MS = 80;
const REOPEN_MS = 350;

type NativeOtpAlertProps = OtpPromptProps & {
  cooldown: number;
  onResendPress?: () => void;
};

export function OtpPrompt(props: OtpPromptProps) {
  const [openCount, setOpenCount] = useState(0);
  const [wasVisible, setWasVisible] = useState(props.visible);
  if (props.visible !== wasVisible) {
    setWasVisible(props.visible);
    if (props.visible) setOpenCount((n) => n + 1);
  }

  const [awaitingResult, setAwaitingResult] = useState(false);
  const [wasLoading, setWasLoading] = useState(props.loading);
  if (props.loading !== wasLoading) {
    setWasLoading(props.loading);
    if (!props.loading && awaitingResult) {
      setAwaitingResult(false);
      if (props.visible) setOpenCount((n) => n + 1);
    }
  }

  const [cooldown, restartCooldown] = useResendCooldown(
    props.visible,
    RESEND_COOLDOWN_SECONDS,
  );
  const resendingRef = useRef(false);
  const verifyingRef = useRef(false);

  const handleVisibleChange = (next: boolean) => {
    if (next) {
      props.onVisibleChange(true);
      return;
    }
    setTimeout(() => {
      if (resendingRef.current) {
        resendingRef.current = false;
        setTimeout(() => setOpenCount((n) => n + 1), REOPEN_MS);
        return;
      }
      if (verifyingRef.current) {
        verifyingRef.current = false;
        return;
      }
      props.onVisibleChange(false);
    }, CLOSE_SETTLE_MS);
  };

  const { onResend, onVerify } = props;
  const onResendPress = onResend
    ? () => {
        resendingRef.current = true;
        restartCooldown();
        onResend();
      }
    : undefined;

  const onVerifyPress = (code: string) => {
    verifyingRef.current = true;
    setAwaitingResult(true);
    onVerify(code);
  };

  return (
    <NativeOtpAlert
      key={openCount}
      {...props}
      onVerify={onVerifyPress}
      onVisibleChange={handleVisibleChange}
      cooldown={cooldown}
      onResendPress={onResendPress}
    />
  );
}

function NativeOtpAlert({
  visible,
  onVisibleChange,
  title,
  message,
  loading,
  error,
  onVerify,
  codeLength = 6,
  format = "digits",
  placeholder,
  alternateLabel,
  onAlternate,
  resendLabel,
  cooldown,
  onResendPress,
}: NativeOtpAlertProps) {
  const colors = useThemeColors();
  const codeState = useNativeState("");
  const [code, setCode] = useState("");

  return (
    <Host style={{ position: "absolute", width: 0, height: 0 }}>
      <Alert
        title={title}
        isPresented={visible}
        onIsPresentedChange={onVisibleChange}
      >
        <Alert.Trigger>
          <SwiftButton
            onPress={() => {}}
            modifiers={[frame({ width: 0, height: 0 })]}
          />
        </Alert.Trigger>
        <Alert.Message>
          <SwiftText>{error ? `${message}\n${error}` : message}</SwiftText>
        </Alert.Message>
        <Alert.Actions>
          <SwiftTextField
            text={codeState}
            placeholder={placeholder ?? "Code à 6 chiffres"}
            maxLength={codeLength}
            onTextChange={(text) =>
              setCode(
                format === "text"
                  ? text.toUpperCase().replace(/[^A-Z0-9]/g, "")
                  : text.replace(/\D/g, ""),
              )
            }
            modifiers={
              format === "text"
                ? [
                    keyboardType("ascii-capable"),
                    textInputAutocapitalization("characters"),
                  ]
                : [keyboardType("numeric"), textContentType("oneTimeCode")]
            }
          />
          {alternateLabel && onAlternate ? (
            <SwiftButton label={alternateLabel} onPress={onAlternate} />
          ) : null}
          {resendLabel && onResendPress ? (
            <SwiftButton
              label={
                cooldown > 0 ? `${resendLabel} (${cooldown}s)` : resendLabel
              }
              onPress={onResendPress}
              modifiers={[disabledModifier(cooldown > 0)]}
            />
          ) : null}
          <SwiftButton
            label="Annuler"
            role="cancel"
            onPress={() => onVisibleChange(false)}
          />
          <SwiftButton
            label="Vérifier"
            onPress={() => onVerify(code)}
            modifiers={[
              disabledModifier(loading || code.length !== codeLength),
              tint(colors.primary),
            ]}
          />
        </Alert.Actions>
      </Alert>
    </Host>
  );
}
