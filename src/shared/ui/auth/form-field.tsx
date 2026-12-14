import type { ReactNode, Ref } from "react";
import {
  Text,
  TextInput,
  View,
  type TextInputInstance,
  type TextInputProps,
} from "react-native";

import { useThemeColors } from "@/core/theme";

type FormFieldProps = TextInputProps & {
  label: string;
  inputRef?: Ref<TextInputInstance>;
  /** Shown inside the field on the right, e.g. a show-password button. */
  trailing?: ReactNode;
};

export function FormField({
  label,
  inputRef,
  trailing,
  ...input
}: FormFieldProps) {
  const colors = useThemeColors();

  return (
    <View>
      <Text className="mb-2 font-sans-medium text-[13px] text-foreground">
        {label}
      </Text>
      <View className="justify-center">
        <TextInput
          ref={inputRef}
          accessibilityLabel={label}
          placeholderTextColor={colors.mutedForeground}
          selectionColor={colors.primary}
          className={`h-[50px] rounded-2xl border border-border bg-muted px-4 font-sans text-[15px] text-foreground ${trailing ? "pr-12" : ""}`}
          {...input}
        />
        {trailing ? <View className="absolute right-2">{trailing}</View> : null}
      </View>
    </View>
  );
}
