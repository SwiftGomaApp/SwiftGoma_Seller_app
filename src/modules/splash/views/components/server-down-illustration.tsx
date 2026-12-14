import { Text, View } from "react-native";

import { useThemeColors } from "@/core/theme";
import {
  Card,
  Icon,
  IllustrationCanvas,
  Orbit,
  Sparkle,
  withAlpha,
} from "@/modules/onboarding/views/components/illustration-parts";

export function ServerDownIllustration() {
  const colors = useThemeColors();

  return (
    <IllustrationCanvas>
      <Orbit
        style={{
          left: 6,
          top: 36,
          width: 308,
          height: 236,
          transform: [{ rotate: "6deg" }],
        }}
      />
      <Sparkle color={colors.primary} style={{ left: 286, top: 52 }} />
      <Sparkle color={colors.primary} style={{ left: 20, top: 246 }} />

      <Card
        raised
        style={{ left: 70, top: 82, width: 180, padding: 10, gap: 8 }}
      >
        <ServerUnit down />
        <ServerUnit />
        <ServerUnit />
      </Card>

      <View
        className="absolute flex-row items-center gap-1 rounded-full px-2 py-[3px]"
        style={{
          left: 200,
          top: 68,
          backgroundColor: colors.destructive,
          transform: [{ rotate: "8deg" }],
        }}
      >
        <Icon
          ios="exclamationmark.triangle.fill"
          android="warning"
          size={9}
          color="#FFFFFF"
        />
        <Text className="font-sans-semibold text-[9.5px] text-white">
          Hors service
        </Text>
      </View>
    </IllustrationCanvas>
  );
}

function ServerUnit({ down }: { down?: boolean }) {
  const colors = useThemeColors();

  return (
    <View
      className="h-[34px] flex-row items-center rounded-xl bg-muted px-3"
      style={
        down
          ? {
              backgroundColor: withAlpha(colors.destructive, 0.08),
              borderWidth: 1,
              borderColor: withAlpha(colors.destructive, 0.3),
            }
          : undefined
      }
    >
      <View
        className="h-[7px] w-[7px] rounded-full"
        style={{ backgroundColor: down ? colors.destructive : colors.border }}
      />
      <View className="ml-[5px] h-[7px] w-[7px] rounded-full bg-border" />
      <View className="ml-auto flex-row gap-[3px]">
        {[0, 1, 2, 3, 4].map((i) => (
          <View key={i} className="h-[14px] w-[3px] rounded-full bg-border" />
        ))}
      </View>
    </View>
  );
}
