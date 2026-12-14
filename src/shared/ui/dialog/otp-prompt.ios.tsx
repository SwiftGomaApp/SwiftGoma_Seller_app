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
import { useState } from "react";

import { useThemeColors } from "@/core/theme";

import type { OtpPromptProps } from "./otp-prompt.types";

export function OtpPrompt(props: OtpPromptProps) {
  const [openCount, setOpenCount] = useState(0);
  const [wasVisible, setWasVisible] = useState(props.visible);
  if (props.visible !== wasVisible) {
    setWasVisible(props.visible);
    if (props.visible) setOpenCount((n) => n + 1);
  }

  return <NativeOtpAlert key={openCount} {...props} />;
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
}: OtpPromptProps) {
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
