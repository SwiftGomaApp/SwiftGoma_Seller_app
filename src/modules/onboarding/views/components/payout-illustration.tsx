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

/** Slide 3: the balance and the mobile money payouts. */
export function PayoutIllustration() {
  const colors = useThemeColors();

  return (
    <IllustrationCanvas>
      <Orbit
        style={{
          left: 4,
          top: 40,
          width: 312,
          height: 250,
          transform: [{ rotate: "6deg" }],
        }}
      />
      <Sparkle color={colors.primary} style={{ left: 290, top: 40 }} />
      <Sparkle color={colors.primary} style={{ left: 14, top: 268 }} />

      {/* Balance */}
      <Card style={{ left: 46, top: 8, width: 228, padding: 12 }}>
        <View className="flex-row items-center justify-between">
          <View>
            <Text className="font-sans text-[11px] text-muted-foreground">
              Solde disponible
            </Text>
            <Text className="mt-[2px] font-sans-extrabold text-[20px] tracking-[-0.6px] text-foreground">
              245 000 FC
            </Text>
          </View>
          <IconTile
            ios="wallet.bifold.fill"
            android="account_balance_wallet"
            size={38}
            background={withAlpha(colors.primary, 0.12)}
            color={colors.primary}
          />
        </View>
      </Card>

      <PayoutRow
        top={96}
        left={28}
        width={264}
        initial="M"
        tint="#16A34A"
        name="M-Pesa"
        detail="Versement · 12 déc."
        amount="+ 45 000 FC"
      />
      <PayoutRow
        highlighted
        top={160}
        left={12}
        width={296}
        initial="A"
        tint="#E11D48"
        name="Airtel Money"
        detail="Commande livrée"
        amount="+ 32 500 FC"
      />
      <PayoutRow
        top={232}
        left={28}
        width={264}
        initial="O"
        tint="#FF7900"
        name="Orange Money"
        detail="Versement · 9 déc."
        amount="+ 18 000 FC"
      />

      {/* Tilted tag */}
      <View
        className="absolute flex-row items-center gap-1 rounded-full border border-border bg-card px-2 py-[3px]"
        style={{ left: 14, top: 88, transform: [{ rotate: "-10deg" }] }}
      >
        <Icon
          ios="lock.fill"
          android="lock"
          size={9}
          color={colors.mutedForeground}
        />
        <Text className="font-sans-medium text-[9.5px] text-muted-foreground">
          Paiement sécurisé
        </Text>
      </View>
    </IllustrationCanvas>
  );
}

function PayoutRow({
  top,
  left,
  width,
  initial,
  tint,
  name,
  detail,
  amount,
  highlighted,
}: {
  top: number;
  left: number;
  width: number;
  initial: string;
  tint: string;
  name: string;
  detail: string;
  amount: string;
  highlighted?: boolean;
}) {
  const colors = useThemeColors();
  const size = highlighted ? 44 : 38;

  return (
    <Card
      raised={highlighted}
      style={{
        top,
        left,
        width,
        padding: highlighted ? 12 : 10,
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
      }}
    >
      <View
        className="items-center justify-center rounded-full"
        style={{
          width: size,
          height: size,
          backgroundColor: withAlpha(tint, 0.14),
        }}
      >
        <Text
          className="font-sans-extrabold"
          style={{ color: tint, fontSize: size * 0.42 }}
        >
          {initial}
        </Text>
      </View>
      <View className="flex-1">
        <Text
          numberOfLines={1}
          className="font-sans-semibold text-[12.5px] text-foreground"
        >
          {name}
        </Text>
        <Text
          numberOfLines={1}
          className="font-sans text-[10.5px] text-muted-foreground"
        >
          {detail}
        </Text>
      </View>
      <View className="items-end gap-1">
        <Text className="font-sans-bold text-[12px] text-foreground">
          {amount}
        </Text>
        {highlighted ? (
          <View className="flex-row items-center gap-[3px] rounded-full bg-primary px-[7px] py-[2px]">
            <Icon
              ios="checkmark"
              android="check"
              size={8}
              color={colors.primaryForeground}
            />
            <Text className="font-sans-semibold text-[9.5px] text-primary-foreground">
              Versé
            </Text>
          </View>
        ) : null}
      </View>
    </Card>
  );
}
