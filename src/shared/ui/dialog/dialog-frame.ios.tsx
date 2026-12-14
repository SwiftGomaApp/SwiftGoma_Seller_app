import {
  Alert,
  Host,
  Button as SwiftButton,
  Text as SwiftText,
} from "@expo/ui/swift-ui";
import {
  disabled as disabledModifier,
  frame,
  tint,
} from "@expo/ui/swift-ui/modifiers";

import { useThemeColors } from "@/core/theme";

import { DialogCard } from "./dialog-card";
import type { DialogButtonVariant, DialogFrameProps } from "./dialog.types";

const ROLES = {
  default: "default",
  cancel: "cancel",
  destructive: "destructive",
} as const satisfies Record<DialogButtonVariant, string>;

export function DialogFrame(props: DialogFrameProps) {
  const colors = useThemeColors();

  if (props.children) return <DialogCard {...props} />;

  const { visible, title, message, buttons, onRequestClose } = props;

  return (
    <Host style={{ position: "absolute", width: 0, height: 0 }}>
      <Alert
        title={title}
        isPresented={visible}
        onIsPresentedChange={(presented) => {
          if (!presented) onRequestClose?.();
        }}
      >
        <Alert.Trigger>
          <SwiftButton
            onPress={() => {}}
            modifiers={[frame({ width: 0, height: 0 })]}
          />
        </Alert.Trigger>
        {message ? (
          <Alert.Message>
            <SwiftText>{message}</SwiftText>
          </Alert.Message>
        ) : null}
        <Alert.Actions>
          {buttons.map((button) => {
            const variant = button.variant ?? "default";
            return (
              <SwiftButton
                key={button.label}
                label={button.label}
                role={ROLES[variant]}
                onPress={button.onPress}
                modifiers={[
                  disabledModifier(!!button.disabled || !!button.loading),
                  ...(variant === "default" ? [tint(colors.primary)] : []),
                ]}
              />
            );
          })}
        </Alert.Actions>
      </Alert>
    </Host>
  );
}
