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

const SHOP_LEFT = 92;
const SHOP_WIDTH = 136;
const STRIPES = 6;
const STRIPE = (SHOP_WIDTH + 16) / STRIPES;

/** A small shop with a striped awning, an order coming in and a payout. */
export function StorefrontIllustration() {
  const colors = useThemeColors();

  return (
    <IllustrationCanvas>
      <Orbit
        style={{
          left: 8,
          top: 26,
          width: 304,
          height: 250,
          transform: [{ rotate: "-6deg" }],
        }}
      />
      <View
        className="absolute rounded-full"
        style={{
          left: 70,
          top: 36,
          width: 180,
          height: 180,
          backgroundColor: withAlpha(colors.primary, 0.1),
        }}
      />
      <Sparkle color={colors.primary} style={{ left: 270, top: 60 }} />
      <Sparkle color={colors.primary} style={{ left: 30, top: 236 }} />

      {/* Sign */}
      <View
        className="absolute items-center justify-center rounded-md bg-foreground"
        style={{ left: 120, top: 58, width: 80, height: 22 }}
      >
        <Text className="font-sans-extrabold text-[9px] tracking-[1.5px] text-background">
          BOUTIQUE
        </Text>
      </View>

      {/* Shop body */}
      <View
        className="absolute rounded-b-2xl border border-border bg-card"
        style={{
          left: SHOP_LEFT,
          top: 112,
          width: SHOP_WIDTH,
          height: 116,
          boxShadow: "0px 12px 28px rgba(12, 10, 9, 0.10)",
        }}
      >
        {/* Door */}
        <View
          className="absolute items-center rounded-t-lg bg-muted"
          style={{ left: 18, bottom: 0, width: 36, height: 62 }}
        >
          <View
            className="mt-2 rounded-full bg-primary px-[5px] py-[1px]"
            style={{ transform: [{ rotate: "-4deg" }] }}
          >
            <Text className="font-sans-bold text-[7px] text-primary-foreground">
              Ouvert
            </Text>
          </View>
          <View
            className="absolute rounded-full bg-border"
            style={{ right: 6, top: 32, width: 4, height: 4 }}
          />
        </View>
        {/* Window with goods */}
        <View
          className="absolute flex-row items-end justify-center gap-[6px] rounded-lg pb-[6px]"
          style={{
            right: 16,
            top: 30,
            width: 50,
            height: 40,
            backgroundColor: withAlpha(colors.primary, 0.12),
          }}
        >
          <Icon
            ios="bag.fill"
            android="shopping_bag"
            size={14}
            color={colors.primary}
          />
          <Icon
            ios="tshirt.fill"
            android="checkroom"
            size={14}
            color={colors.primary}
          />
        </View>
      </View>

      {/* Awning stripes */}
      <View
        className="absolute flex-row overflow-hidden rounded-t-lg"
        style={{ left: SHOP_LEFT - 8, top: 84, width: SHOP_WIDTH + 16 }}
      >
        {Array.from({ length: STRIPES }, (_, i) => (
          <View
            key={i}
            style={{
              width: STRIPE,
              height: 26,
              backgroundColor: i % 2 === 0 ? colors.primary : colors.card,
            }}
          />
        ))}
      </View>
      {/* Awning scallops */}
      <View
        className="absolute flex-row"
        style={{ left: SHOP_LEFT - 8, top: 110 }}
      >
        {Array.from({ length: STRIPES }, (_, i) => (
          <View
            key={i}
            style={{
              width: STRIPE,
              height: STRIPE / 2,
              borderBottomLeftRadius: STRIPE / 2,
              borderBottomRightRadius: STRIPE / 2,
              backgroundColor: i % 2 === 0 ? colors.primary : colors.card,
              borderColor: colors.border,
              borderWidth: i % 2 === 0 ? 0 : 1,
              borderTopWidth: 0,
            }}
          />
        ))}
      </View>

      {/* Ground */}
      <View
        className="absolute rounded-full bg-border"
        style={{ left: 60, top: 230, width: 200, height: 2 }}
      />

      {/* Order coming in */}
      <Card
        raised
        style={{
          left: 4,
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
            ios="bag.fill"
            android="shopping_bag"
            size={12}
            color={colors.primaryForeground}
          />
        </View>
        <Text className="font-sans-semibold text-[11px] text-foreground">
          +1 commande
        </Text>
      </Card>

      {/* Payout */}
      <Card
        style={{
          left: 214,
          top: 132,
          padding: 10,
          flexDirection: "row",
          alignItems: "center",
          gap: 8,
        }}
      >
        <View
          className="h-[28px] w-[28px] items-center justify-center rounded-full"
          style={{ backgroundColor: withAlpha("#16A34A", 0.14) }}
        >
          <Icon ios="checkmark" android="check" size={12} color="#16A34A" />
        </View>
        <View>
          <Text className="font-sans-bold text-[12px] text-foreground">
            45 000 FC
          </Text>
          <Text className="font-sans text-[10px] text-muted-foreground">
            Versé
          </Text>
        </View>
      </Card>

      {/* Notification */}
      <Card
        style={{
          left: 44,
          top: 62,
          width: 42,
          height: 42,
          borderRadius: 21,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon
          ios="bell.fill"
          android="notifications"
          size={18}
          color={colors.primary}
        />
      </Card>
    </IllustrationCanvas>
  );
}
