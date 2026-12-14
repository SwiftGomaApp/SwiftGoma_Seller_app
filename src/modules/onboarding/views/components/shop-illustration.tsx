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
} from "./illustration-parts";

const PRODUCTS = [
  {
    name: "Pagne wax",
    detail: "25 $ · Stock 12",
    ios: "tshirt.fill",
    android: "checkroom",
  },
  {
    name: "Sac en cuir",
    detail: "40 $ · Stock 5",
    ios: "bag.fill",
    android: "shopping_bag",
  },
  {
    name: "Téléphone",
    detail: "120 $ · Stock 3",
    ios: "iphone",
    android: "smartphone",
  },
] as const;

/** Slide 1: a shop card and its product list. */
export function ShopIllustration() {
  const colors = useThemeColors();
  const tint = withAlpha(colors.primary, 0.12);

  return (
    <IllustrationCanvas>
      <Orbit
        style={{
          left: 6,
          top: 18,
          width: 308,
          height: 262,
          transform: [{ rotate: "-8deg" }],
        }}
      />
      <Sparkle color={colors.primary} style={{ left: 20, top: 226 }} />
      <Sparkle color={colors.primary} style={{ left: 284, top: 86 }} />

      {/* Shop card */}
      <Card style={{ left: 14, top: 36, width: 172, padding: 12 }}>
        <View className="flex-row items-center gap-[10px]">
          <IconTile
            ios="storefront.fill"
            android="storefront"
            size={40}
            background={colors.primary}
            color={colors.primaryForeground}
          />
          <View className="flex-1">
            <Text
              numberOfLines={1}
              className="font-sans-bold text-[13px] text-foreground"
            >
              Chez Amani
            </Text>
            <Text className="font-sans text-[11px] text-muted-foreground">
              Goma · Himbi
            </Text>
          </View>
        </View>
        <View className="my-[10px] h-px bg-border" />
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-1">
            <Icon ios="star.fill" android="star" size={11} color="#F5A524" />
            <Text className="font-sans-medium text-[11px] text-foreground">
              4,8 (120)
            </Text>
          </View>
          <Text className="font-sans text-[11px] text-muted-foreground">
            24 produits
          </Text>
        </View>
      </Card>

      {/* Product list */}
      <Card raised style={{ left: 108, top: 118, width: 198, padding: 6 }}>
        {PRODUCTS.map((p, i) => (
          <View
            key={p.name}
            className="flex-row items-center gap-[10px] rounded-xl px-[6px] py-[6px]"
            style={i === 0 ? { backgroundColor: colors.muted } : undefined}
          >
            <IconTile
              ios={p.ios}
              android={p.android}
              size={34}
              background={tint}
              color={colors.primary}
            />
            <View className="flex-1">
              <Text
                numberOfLines={1}
                className="font-sans-semibold text-[12px] text-foreground"
              >
                {p.name}
              </Text>
              <Text className="font-sans text-[10.5px] text-muted-foreground">
                {p.detail}
              </Text>
            </View>
          </View>
        ))}
      </Card>

      {/* New order bell */}
      <Card
        style={{
          left: 214,
          top: 28,
          width: 46,
          height: 46,
          borderRadius: 23,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon
          ios="bell.fill"
          android="notifications"
          size={20}
          color={colors.primary}
        />
        <View
          className="absolute items-center justify-center rounded-full bg-primary"
          style={{ right: -2, top: -2, width: 18, height: 18 }}
        >
          <Text className="font-sans-bold text-[10px] text-primary-foreground">
            3
          </Text>
        </View>
      </Card>

      {/* "Published" pill */}
      <View
        className="absolute flex-row items-center gap-1 rounded-full bg-primary px-[10px] py-[5px]"
        style={{
          left: 34,
          top: 150,
          transform: [{ rotate: "-6deg" }],
          boxShadow: `0px 6px 14px ${withAlpha(colors.primary, 0.35)}`,
        }}
      >
        <Icon
          ios="checkmark"
          android="check"
          size={10}
          color={colors.primaryForeground}
        />
        <Text className="font-sans-semibold text-[11px] text-primary-foreground">
          Publié
        </Text>
      </View>
    </IllustrationCanvas>
  );
}
