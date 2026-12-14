import { ActivityIndicator, Text } from "react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";

import { useThemeColors } from "@/core/theme";

export const LOADING_MIN_MS = 1500;

const SPINNER_SCALE = 0.75;

type LoadingScreenProps = {
  label?: string;
  overlay?: boolean;
};

export function LoadingScreen({
  label = "Chargement en cours",
  overlay = false,
}: LoadingScreenProps) {
  const colors = useThemeColors();

  return (
    <Animated.View
      entering={FadeIn.duration(200)}
      exiting={FadeOut.duration(200)}
      accessible
      accessibilityLabel={label}
      accessibilityRole="progressbar"
      className={`items-center justify-center bg-background ${
        overlay ? "absolute inset-0" : "flex-1"
      }`}
    >
      <ActivityIndicator
        size={"small"}
        color={colors.mutedForeground}
        style={{ transform: [{ scale: SPINNER_SCALE }] }}
      />
      <Text className="mt-2 font-sans text-[13px] text-muted-foreground">
        {label}
      </Text>
    </Animated.View>
  );
}
