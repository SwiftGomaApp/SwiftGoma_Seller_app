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

export function OfflineIllustration() {
  const colors = useThemeColors();

  return (
    <IllustrationCanvas>
      <Orbit
        style={{
          left: 10,
          top: 30,
          width: 300,
          height: 240,
          transform: [{ rotate: "-8deg" }],
        }}
      />
      <Sparkle color={colors.primary} style={{ left: 28, top: 36 }} />
      <Sparkle color={colors.primary} style={{ left: 282, top: 254 }} />

      <Card
        raised
        style={{
          left: 98,
          top: 28,
          width: 124,
          height: 236,
          borderRadius: 28,
          padding: 8,
        }}
      >
        <View className="flex-1 items-center rounded-[22px] bg-muted px-3 pt-3">
          <View className="h-[5px] w-[34px] rounded-full bg-border" />
          <View
            className="mt-8 h-[64px] w-[64px] items-center justify-center rounded-full"
            style={{ backgroundColor: withAlpha(colors.primary, 0.12) }}
          >
            <Icon
              ios="wifi.slash"
              android="wifi_off"
              size={28}
              color={colors.primary}
            />
          </View>
          <Text className="mt-3 font-sans-bold text-[12px] text-foreground">
            Hors ligne
          </Text>
          <Text className="mt-1 text-center font-sans text-[9px] leading-[12px] text-muted-foreground">
            Aucun réseau détecté
          </Text>
          <View className="mt-4 w-full gap-[6px]">
            <View className="h-[6px] w-full rounded-full bg-border" />
            <View className="h-[6px] w-[70%] rounded-full bg-border" />
          </View>
        </View>
      </Card>

      <Card style={{ left: 16, top: 84, padding: 10 }}>
        <View className="flex-row items-end gap-[3px]">
          {[8, 13, 18, 23].map((height) => (
            <View
              key={height}
              className="w-[5px] rounded-full bg-border"
              style={{ height }}
            />
          ))}
        </View>
        <Text className="mt-2 font-sans-medium text-[9.5px] text-muted-foreground">
          Pas de réseau
        </Text>
      </Card>

      <Card style={{ left: 200, top: 158, padding: 10 }}>
        <View className="items-center">
          <Icon
            ios="icloud.slash"
            android="cloud_off"
            size={22}
            color={colors.mutedForeground}
          />
          <Text className="mt-1 font-sans-medium text-[9.5px] text-muted-foreground">
            Synchro en pause
          </Text>
        </View>
      </Card>

      <View
        className="absolute flex-row items-center gap-1 rounded-full px-2 py-[3px]"
        style={{
          left: 192,
          top: 40,
          backgroundColor: colors.primary,
          transform: [{ rotate: "8deg" }],
        }}
      >
        <Icon
          ios="airplane"
          android="airplanemode_active"
          size={9}
          color={colors.primaryForeground}
        />
        <Text className="font-sans-semibold text-[9.5px] text-primary-foreground">
          Mode avion ?
        </Text>
      </View>
    </IllustrationCanvas>
  );
}
