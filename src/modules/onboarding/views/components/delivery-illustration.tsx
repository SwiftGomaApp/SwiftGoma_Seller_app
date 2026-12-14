import { Text, View } from "react-native";

import { useThemeColors } from "@/core/theme";

import {
  CANVAS_WIDTH,
  Card,
  Icon,
  IllustrationCanvas,
  Sparkle,
  withAlpha,
} from "./illustration-parts";

const GRID_COLS = 16;
const GRID_ROWS = 10;
const GRID_GAP = CANVAS_WIDTH / GRID_COLS;

const SHOP = { x: 64, y: 140 };
const BUYER = { x: 256, y: 84 };
const ROUTE_DOTS = 14;

export function DeliveryIllustration() {
  const colors = useThemeColors();

  const route = Array.from({ length: ROUTE_DOTS }, (_, i) => {
    const t = (i + 1) / (ROUTE_DOTS + 1);
    const bend = Math.sin(t * Math.PI) * -26;
    return {
      x: SHOP.x + (BUYER.x - SHOP.x) * t,
      y: SHOP.y + (BUYER.y - SHOP.y) * t + bend,
    };
  });
  const rider = route[Math.floor(ROUTE_DOTS / 2)];

  return (
    <IllustrationCanvas>
      {Array.from({ length: GRID_ROWS * GRID_COLS }, (_, i) => {
        const col = i % GRID_COLS;
        const row = Math.floor(i / GRID_COLS);
        return (
          <View
            key={i}
            className="absolute rounded-full"
            style={{
              left: col * GRID_GAP + GRID_GAP / 2 - 1.5,
              top: 12 + row * GRID_GAP,
              width: 3,
              height: 3,
              backgroundColor: colors.border,
            }}
          />
        );
      })}
      <Sparkle color={colors.primary} style={{ left: 10, top: 36 }} />
      <Sparkle color={colors.primary} style={{ left: 286, top: 176 }} />

      {route.map((p, i) => (
        <View
          key={i}
          className="absolute rounded-full"
          style={{
            left: p.x - 2.5,
            top: p.y - 2.5,
            width: 5,
            height: 5,
            backgroundColor: withAlpha(colors.primary, 0.55),
          }}
        />
      ))}

      <View
        className="absolute items-center"
        style={{ left: SHOP.x - 40, top: SHOP.y - 26, width: 80 }}
      >
        <View
          className="items-center justify-center rounded-full bg-primary"
          style={{
            width: 52,
            height: 52,
            borderWidth: 4,
            borderColor: colors.background,
            boxShadow: `0px 8px 18px ${withAlpha(colors.primary, 0.4)}`,
          }}
        >
          <Icon
            ios="storefront.fill"
            android="storefront"
            size={22}
            color={colors.primaryForeground}
          />
        </View>
        <Text className="mt-1 font-sans-semibold text-[11px] text-foreground">
          Votre boutique
        </Text>
      </View>

      <View
        className="absolute items-center"
        style={{ left: BUYER.x - 40, top: BUYER.y - 24, width: 80 }}
      >
        <View
          className="items-center justify-center rounded-full border border-border bg-card"
          style={{
            width: 48,
            height: 48,
            boxShadow: "0px 8px 20px rgba(12, 10, 9, 0.12)",
          }}
        >
          <Icon ios="house.fill" android="home" size={20} color={colors.foreground} />
        </View>
        <Text className="mt-1 font-sans-semibold text-[11px] text-foreground">
          Acheteur
        </Text>
      </View>

      <Card
        raised
        style={{
          left: rider.x - 21,
          top: rider.y - 21,
          width: 42,
          height: 42,
          borderRadius: 21,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon
          ios="scooter"
          android="two_wheeler"
          size={20}
          color={colors.primary}
        />
      </Card>

      <Card
        style={{
          left: 96,
          top: 18,
          borderRadius: 999,
          paddingHorizontal: 12,
          paddingVertical: 7,
          flexDirection: "row",
          alignItems: "center",
          gap: 6,
        }}
      >
        <View className="h-[7px] w-[7px] rounded-full bg-primary" />
        <Text className="font-sans-medium text-[11px] text-foreground">
          En cours de livraison
        </Text>
      </Card>

      <Card
        raised
        style={{
          left: 22,
          top: 206,
          width: 276,
          padding: 6,
          flexDirection: "row",
          gap: 6,
        }}
      >
        <Choice
          selected
          label="Livraison"
          detail="Vos livreurs"
          ios="scooter"
          android="two_wheeler"
        />
        <Choice
          label="Retrait"
          detail="En boutique"
          ios="bag.fill"
          android="shopping_bag"
        />
      </Card>
    </IllustrationCanvas>
  );
}

function Choice({
  selected,
  label,
  detail,
  ios,
  android,
}: {
  selected?: boolean;
  label: string;
  detail: string;
  ios: "scooter" | "bag.fill";
  android: "two_wheeler" | "shopping_bag";
}) {
  const colors = useThemeColors();
  return (
    <View
      className="flex-1 flex-row items-center gap-2 rounded-xl px-[10px] py-[9px]"
      style={{
        backgroundColor: selected
          ? withAlpha(colors.primary, 0.1)
          : colors.muted,
        borderWidth: 1.5,
        borderColor: selected ? colors.primary : "transparent",
      }}
    >
      <Icon
        ios={ios}
        android={android}
        size={18}
        color={selected ? colors.primary : colors.mutedForeground}
      />
      <View className="flex-1">
        <Text className="font-sans-semibold text-[12px] text-foreground">
          {label}
        </Text>
        <Text className="font-sans text-[10.5px] text-muted-foreground">
          {detail}
        </Text>
      </View>
    </View>
  );
}
