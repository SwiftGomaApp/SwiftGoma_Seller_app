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

export function SellerOnlyIllustration() {
  const colors = useThemeColors();

  return (
    <IllustrationCanvas>
      <Orbit
        style={{
          left: 12,
          top: 34,
          width: 296,
          height: 232,
          transform: [{ rotate: "6deg" }],
        }}
      />
      <Sparkle color={colors.primary} style={{ left: 30, top: 40 }} />
      <Sparkle color={colors.primary} style={{ left: 280, top: 250 }} />

      <Card
        raised
        style={{
          left: 86,
          top: 36,
          width: 148,
          height: 208,
          borderRadius: 24,
          padding: 14,
        }}
      >
        <View className="items-center">
          <View
            className="h-[64px] w-[64px] items-center justify-center rounded-full"
            style={{ backgroundColor: withAlpha(colors.primary, 0.12) }}
          >
            <Icon
              ios="storefront.fill"
              android="storefront"
              size={28}
              color={colors.primary}
            />
            <View
              className="absolute h-[24px] w-[24px] items-center justify-center rounded-full border-2 border-card"
              style={{ right: -4, bottom: -4, backgroundColor: colors.primary }}
            >
              <Icon
                ios="lock.fill"
                android="lock"
                size={11}
                color={colors.primaryForeground}
              />
            </View>
          </View>
          <Text className="mt-3 font-sans-bold text-[12px] text-foreground">
            Espace vendeur
          </Text>
          <Text className="mt-1 text-center font-sans text-[9px] leading-[12px] text-muted-foreground">
            Accès réservé aux boutiques
          </Text>
        </View>
        <View className="mt-4 gap-[6px]">
          <View className="h-[6px] w-full rounded-full bg-border" />
          <View className="h-[6px] w-[80%] rounded-full bg-border" />
          <View className="h-[6px] w-[55%] rounded-full bg-border" />
        </View>
      </Card>

      <Card style={{ left: 12, top: 168, padding: 10 }}>
        <View className="flex-row items-center gap-2">
          <View className="h-[28px] w-[28px] items-center justify-center rounded-full bg-muted">
            <Icon
              ios="person.fill"
              android="person"
              size={14}
              color={colors.mutedForeground}
            />
          </View>
          <View>
            <Text className="font-sans-semibold text-[9.5px] text-foreground">
              Compte acheteur
            </Text>
            <View className="mt-[2px] flex-row items-center gap-1">
              <Icon
                ios="xmark.circle.fill"
                android="cancel"
                size={9}
                color={colors.destructive}
              />
              <Text className="font-sans text-[8.5px] text-muted-foreground">
                Non autorisé
              </Text>
            </View>
          </View>
        </View>
      </Card>

      <Card style={{ left: 204, top: 92, padding: 10 }}>
        <View className="items-center">
          <View
            className="h-[28px] w-[28px] items-center justify-center rounded-full"
            style={{ backgroundColor: withAlpha(colors.primary, 0.12) }}
          >
            <Icon ios="plus" android="add" size={14} color={colors.primary} />
          </View>
          <Text className="mt-1 font-sans-semibold text-[9.5px] text-foreground">
            Compte vendeur
          </Text>
          <Text className="font-sans text-[8.5px] text-muted-foreground">
            À créer
          </Text>
        </View>
      </Card>

      <View
        className="absolute flex-row items-center gap-1 rounded-full px-2 py-[3px]"
        style={{
          left: 40,
          top: 64,
          backgroundColor: colors.primary,
          transform: [{ rotate: "-8deg" }],
        }}
      >
        <Icon
          ios="checkmark.seal.fill"
          android="verified"
          size={9}
          color={colors.primaryForeground}
        />
        <Text className="font-sans-semibold text-[9.5px] text-primary-foreground">
          Vendeurs uniquement
        </Text>
      </View>
    </IllustrationCanvas>
  );
}
