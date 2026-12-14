import { Text, View } from "react-native";

import { useThemeColors } from "@/core/theme";
import {
  Card,
  Icon,
  IconTile,
  IllustrationCanvas,
  Orbit,
  Sparkle,
  withAlpha,
} from "@/modules/onboarding/views/components/illustration-parts";

const BARS = [0.45, 0.7, 0.5, 0.85, 0.6, 1, 0.75];
const BAR_AREA = 46;

const ORDERS = [
  {
    name: "Pagne wax",
    amount: "25 $",
    ios: "tshirt.fill",
    android: "checkroom",
  },
  {
    name: "Sac en cuir",
    amount: "40 $",
    ios: "bag.fill",
    android: "shopping_bag",
  },
] as const;

/** A phone showing the shop's dashboard, unlocked. */
export function DashboardIllustration() {
  const colors = useThemeColors();
  const tint = withAlpha(colors.primary, 0.12);

  return (
    <IllustrationCanvas>
      <Orbit
        style={{
          left: 10,
          top: 22,
          width: 300,
          height: 256,
          transform: [{ rotate: "8deg" }],
        }}
      />
      <View
        className="absolute rounded-full"
        style={{
          left: 76,
          top: 50,
          width: 168,
          height: 168,
          backgroundColor: withAlpha(colors.primary, 0.1),
        }}
      />
      <Sparkle color={colors.primary} style={{ left: 22, top: 70 }} />
      <Sparkle color={colors.primary} style={{ left: 276, top: 232 }} />

      {/* Phone */}
      <View
        className="absolute rounded-[28px] border-[3px] border-foreground bg-card"
        style={{
          left: 96,
          top: 14,
          width: 128,
          height: 262,
          padding: 9,
          boxShadow: "0px 16px 34px rgba(12, 10, 9, 0.16)",
        }}
      >
        {/* Notch */}
        <View className="mb-[10px] h-[5px] w-[38px] self-center rounded-full bg-foreground" />

        <Text className="font-sans text-[8.5px] text-muted-foreground">
          Bonjour,
        </Text>
        <Text className="font-sans-bold text-[12px] text-foreground">
          Chez Amani
        </Text>

        {/* Sales card */}
        <View className="mt-2 rounded-xl bg-primary p-2">
          <Text className="font-sans text-[8px] text-primary-foreground opacity-80">
            Ventes du jour
          </Text>
          <Text className="font-sans-extrabold text-[13px] text-primary-foreground">
            125 000 FC
          </Text>
          <View
            className="mt-1 flex-row items-end justify-between"
            style={{ height: BAR_AREA }}
          >
            {BARS.map((h, i) => (
              <View
                key={i}
                className="rounded-[2px]"
                style={{
                  width: 9,
                  height: BAR_AREA * h,
                  backgroundColor: colors.primaryForeground,
                  opacity: i === BARS.length - 2 ? 1 : 0.55,
                }}
              />
            ))}
          </View>
        </View>

        {/* Latest orders */}
        <Text className="mb-1 mt-3 font-sans-semibold text-[9px] text-foreground">
          Dernières commandes
        </Text>
        {ORDERS.map((o) => (
          <View
            key={o.name}
            className="mb-[5px] flex-row items-center gap-[6px] rounded-lg bg-muted p-[5px]"
          >
            <IconTile
              ios={o.ios}
              android={o.android}
              size={20}
              background={tint}
              color={colors.primary}
            />
            <Text
              numberOfLines={1}
              className="flex-1 font-sans-medium text-[8.5px] text-foreground"
            >
              {o.name}
            </Text>
            <Text className="font-sans-bold text-[8.5px] text-foreground">
              {o.amount}
            </Text>
          </View>
        ))}
      </View>

      {/* Unlocked badge */}
      <View
        className="absolute items-center justify-center rounded-full bg-primary"
        style={{
          left: 200,
          top: 38,
          width: 50,
          height: 50,
          borderWidth: 4,
          borderColor: colors.background,
          boxShadow: `0px 8px 18px ${withAlpha(colors.primary, 0.4)}`,
        }}
      >
        <Icon
          ios="lock.open.fill"
          android="lock_open"
          size={20}
          color={colors.primaryForeground}
        />
      </View>

      {/* New order chip */}
      <Card
        raised
        style={{
          left: 8,
          top: 150,
          borderRadius: 999,
          paddingLeft: 6,
          paddingRight: 12,
          paddingVertical: 6,
          flexDirection: "row",
          alignItems: "center",
          gap: 7,
        }}
      >
        <View className="h-[26px] w-[26px] items-center justify-center rounded-full bg-primary">
          <Icon
            ios="bell.fill"
            android="notifications"
            size={12}
            color={colors.primaryForeground}
          />
        </View>
        <Text className="font-sans-semibold text-[11px] text-foreground">
          Nouvelle commande
        </Text>
      </Card>

      {/* Rating chip */}
      <Card
        style={{
          left: 218,
          top: 196,
          paddingHorizontal: 10,
          paddingVertical: 7,
          flexDirection: "row",
          alignItems: "center",
          gap: 4,
        }}
      >
        <Icon ios="star.fill" android="star" size={12} color="#F5A524" />
        <Text className="font-sans-bold text-[12px] text-foreground">4,8</Text>
      </Card>
    </IllustrationCanvas>
  );
}
