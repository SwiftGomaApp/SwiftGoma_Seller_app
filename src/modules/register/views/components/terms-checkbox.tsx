import { SymbolView } from "expo-symbols";
import { Pressable, Text, View } from "react-native";

import { useThemeColors } from "@/core/theme";

type TermsCheckboxProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  text: {
    before: string;
    terms: string;
    middle: string;
    privacy: string;
    after: string;
  };
};

export function TermsCheckbox({ checked, onChange, text }: TermsCheckboxProps) {
  const colors = useThemeColors();
  const fullText = `${text.before}${text.terms}${text.middle}${text.privacy}${text.after}`;

  return (
    <Pressable
      onPress={() => onChange(!checked)}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      accessibilityLabel={fullText}
      hitSlop={6}
      className="flex-row items-start gap-3"
    >
      <View
        className="mt-[1px] h-[22px] w-[22px] items-center justify-center rounded-md border-[1.5px]"
        style={{
          backgroundColor: checked ? colors.primary : "transparent",
          borderColor: checked ? colors.primary : colors.ring,
        }}
      >
        {checked ? (
          <SymbolView
            name={{ ios: "checkmark", android: "check", web: "check" }}
            size={14}
            weight="bold"
            tintColor={colors.primaryForeground}
          />
        ) : null}
      </View>
      <Text className="flex-1 font-sans text-[13px] leading-[19px] text-muted-foreground">
        {text.before}
        <Text className="text-foreground underline">{text.terms}</Text>
        {text.middle}
        <Text className="text-foreground underline">{text.privacy}</Text>
        {text.after}
      </Text>
    </Pressable>
  );
}
