import type { ReactNode } from "react";
import { Text, View } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/shared/ui/button";

type NoConnectionProps = {
  illustration: ReactNode;
  title: string;
  message: string;
  retryLabel: string;
  retrying: boolean;
  onRetry: () => void;
};

export function NoConnection({
  illustration,
  title,
  message,
  retryLabel,
  retrying,
  onRetry,
}: NoConnectionProps) {
  const insets = useSafeAreaInsets();

  return (
    <Animated.View entering={FadeIn.duration(250)} style={{ flex: 1 }}>
      <View
        className="flex-1 bg-background px-5"
        style={{ paddingTop: insets.top, paddingBottom: insets.bottom + 16 }}
      >
        <View className="flex-1 items-center justify-center px-2">
          <View
            style={{ width: "100%", maxWidth: 300, aspectRatio: 320 / 300 }}
          >
            {illustration}
          </View>
          <Text
            accessibilityRole="header"
            className="mt-6 text-center font-sans-semibold text-[18px] text-foreground"
          >
            {title}
          </Text>
          <Text className="mt-2 text-center font-sans text-[15px] leading-[22px] text-muted-foreground">
            {message}
          </Text>
        </View>

        <Button
          label={retryLabel}
          size="lg"
          fullWidth
          loading={retrying}
          disabled={retrying}
          onPress={onRetry}
        />
      </View>
    </Animated.View>
  );
}
