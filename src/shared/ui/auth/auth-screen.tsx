import { StatusBar } from "expo-status-bar";
import { useColorScheme } from "nativewind";
import { useState, type ReactNode } from "react";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { getAppFooterLabel } from "@/core/app";
import { Button } from "@/shared/ui/button";

/** Keeps the drawing small so the title and buttons stay the focus. */
const ILLUSTRATION_MAX_WIDTH = 290;

type AuthScreenProps = {
  illustration: ReactNode;
  title: string;
  description: string;
  labels: { google: string; apple: string; or: string; email: string };
  onGoogle: () => void;
  onApple: () => void;
  onEmail: () => void;
  /** "Déjà un compte ? " + "Se connecter" */
  switchPrompt: string;
  switchLabel: string;
  onSwitch: () => void;
  /** Sheets and dialogs of the screen. */
  children?: ReactNode;
};

/** Shared layout of the login and sign-up screens. */
export function AuthScreen({
  illustration,
  title,
  description,
  labels,
  onGoogle,
  onApple,
  onEmail,
  switchPrompt,
  switchLabel,
  onSwitch,
  children,
}: AuthScreenProps) {
  const insets = useSafeAreaInsets();
  const { colorScheme } = useColorScheme();
  const [footer] = useState(() => getAppFooterLabel());

  return (
    <View
      className="flex-1 bg-background px-6"
      style={{ paddingTop: insets.top + 16, paddingBottom: insets.bottom + 16 }}
    >
      <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />

      <View className="flex-1 items-center justify-center py-4">
        <View
          style={{
            width: "100%",
            maxWidth: ILLUSTRATION_MAX_WIDTH,
            maxHeight: "100%",
            aspectRatio: 320 / 300,
          }}
        >
          {illustration}
        </View>
      </View>

      <Text
        accessibilityRole="header"
        className="text-center font-sans-bold text-[26px] leading-[32px] tracking-[-0.8px] text-foreground"
      >
        {title}
      </Text>
      <Text className="mb-10 mt-2 text-center font-sans text-[15px] leading-[22px] text-muted-foreground">
        {description}
      </Text>

      <View className="gap-3">
        <Button
          label={labels.google}
          variant="black"
          size="lg"
          fullWidth
          onPress={onGoogle}
          leading={{ image: require("@/assets/images/google.svg") }}
        />
        <Button
          label={labels.apple}
          variant="black"
          size="lg"
          fullWidth
          onPress={onApple}
          leading={{
            image: require("@/assets/images/apple.svg"),
            sfSymbol: "apple.logo",
            tinted: true,
          }}
        />
        <View className="flex-row items-center gap-3 py-1">
          <View className="h-px flex-1 bg-border" />
          <Text className="font-sans text-[13px] text-muted-foreground">
            {labels.or}
          </Text>
          <View className="h-px flex-1 bg-border" />
        </View>
        <Pressable
          onPress={onEmail}
          accessibilityRole="button"
          className="h-[46px] items-center justify-center rounded-full bg-muted active:opacity-80"
        >
          <Text className="font-sans-medium text-[15px] text-muted-foreground">
            {labels.email}
          </Text>
        </Pressable>
      </View>

      <Text className="mt-5 text-center font-sans text-[14px] text-muted-foreground">
        {switchPrompt}
        <Text
          onPress={onSwitch}
          accessibilityRole="link"
          suppressHighlighting
          className="font-sans-semibold text-primary"
        >
          {switchLabel}
        </Text>
      </Text>

      <Text className="mt-3 text-center font-sans text-[12px] text-muted-foreground">
        {footer}
      </Text>

      {children}
    </View>
  );
}
