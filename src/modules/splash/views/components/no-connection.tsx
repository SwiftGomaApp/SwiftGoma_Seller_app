import { useThemeColors } from "@/core/theme";
import { Image } from "expo-image";
import { ActivityIndicator, Pressable, Text, View } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const ILLUSTRATION_WIDTH = 200;
const ILLUSTRATION_HEIGHT = Math.round((ILLUSTRATION_WIDTH * 775) / 960);

type NoConnectionProps = {
  title: string;
  message: string;
  retryLabel: string;
  retrying: boolean;
  onRetry: () => void;
};

export function NoConnection({
  title,
  message,
  retryLabel,
  retrying,
  onRetry,
}: NoConnectionProps) {
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();

  return (
    <Animated.View entering={FadeIn.duration(250)} style={{ flex: 1 }}>
      <View
        className="flex-1 bg-background px-5"
        style={{ paddingTop: insets.top, paddingBottom: insets.bottom + 16 }}
      >
        <View className="flex-1 items-center justify-center px-2">
          <Image
            source={require("@/assets/images/server-down.svg")}
            contentFit="contain"
            accessible={false}
            style={{ width: ILLUSTRATION_WIDTH, height: ILLUSTRATION_HEIGHT }}
          />
          <Text
            accessibilityRole="header"
            className="mt-8 text-center font-sans-semibold text-[18px] text-foreground"
          >
            {title}
          </Text>
          <Text className="mt-2 text-center font-sans text-[15px] leading-[22px] text-muted-foreground">
            {message}
          </Text>
        </View>

        <Pressable
          onPress={onRetry}
          disabled={retrying}
          accessibilityRole="button"
          accessibilityLabel={retryLabel}
          accessibilityState={{ busy: retrying, disabled: retrying }}
          className="h-[56px] items-center justify-center rounded-full bg-primary active:opacity-80"
        >
          {retrying ? (
            <ActivityIndicator color={colors.primaryForeground} />
          ) : (
            <Text className="font-sans-semibold text-[16px] text-primary-foreground">
              {retryLabel}
            </Text>
          )}
        </Pressable>
      </View>
    </Animated.View>
  );
}
