import { SymbolView, type SymbolViewProps } from "expo-symbols";
import { useState, type ReactNode } from "react";
import { View, type StyleProp, type ViewStyle } from "react-native";

import { useThemeColors } from "@/core/theme";

/** Every illustration is drawn on this fixed canvas, then scaled to fit. */
export const CANVAS_WIDTH = 320;
export const CANVAS_HEIGHT = 300;
const MAX_SCALE = 1.25;

type AndroidName = NonNullable<
  Exclude<SymbolViewProps["name"], string>["android"]
>;

type IconProps = {
  ios: Extract<SymbolViewProps["name"], string>;
  android: AndroidName;
  size: number;
  color: string;
};

export function Icon({ ios, android, size, color }: IconProps) {
  return (
    <SymbolView
      name={{ ios, android, web: android }}
      size={size}
      tintColor={color}
      weight="semibold"
    />
  );
}

/** Scales the 320×300 drawing to the space it gets, keeping its proportions. */
export function IllustrationCanvas({ children }: { children: ReactNode }) {
  const [scale, setScale] = useState(0);

  return (
    <View
      className="flex-1 items-center justify-center"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      onLayout={(e) => {
        const { width, height } = e.nativeEvent.layout;
        setScale(
          Math.min(width / CANVAS_WIDTH, height / CANVAS_HEIGHT, MAX_SCALE),
        );
      }}
    >
      {scale > 0 ? (
        <View
          style={{
            width: CANVAS_WIDTH * scale,
            height: CANVAS_HEIGHT * scale,
          }}
        >
          <View
            style={{
              position: "absolute",
              width: CANVAS_WIDTH,
              height: CANVAS_HEIGHT,
              left: (CANVAS_WIDTH * scale - CANVAS_WIDTH) / 2,
              top: (CANVAS_HEIGHT * scale - CANVAS_HEIGHT) / 2,
              transform: [{ scale }],
            }}
          >
            {children}
          </View>
        </View>
      ) : null}
    </View>
  );
}

const SHADOW = "0px 8px 24px rgba(12, 10, 9, 0.08)";

/** A white rounded card with a soft shadow, placed absolutely on the canvas. */
export function Card({
  style,
  children,
  raised,
}: {
  style: StyleProp<ViewStyle>;
  children: ReactNode;
  raised?: boolean;
}) {
  return (
    <View
      className="absolute rounded-2xl border border-border bg-card"
      style={[
        { boxShadow: raised ? "0px 14px 32px rgba(12, 10, 9, 0.14)" : SHADOW },
        style,
      ]}
    >
      {children}
    </View>
  );
}

/** Dashed loop drawn behind the cards, like a travelled path. */
export function Orbit({ style }: { style: StyleProp<ViewStyle> }) {
  const colors = useThemeColors();
  return (
    <View
      className="absolute"
      style={[
        {
          borderWidth: 1.5,
          borderStyle: "dashed",
          borderColor: colors.border,
          borderRadius: 999,
        },
        style,
      ]}
    />
  );
}

/** A rounded square with an icon, used for product photos and logos. */
export function IconTile({
  ios,
  android,
  size = 40,
  background,
  color,
}: {
  ios: IconProps["ios"];
  android: AndroidName;
  size?: number;
  background: string;
  color: string;
}) {
  return (
    <View
      className="items-center justify-center rounded-xl"
      style={{ width: size, height: size, backgroundColor: background }}
    >
      <Icon ios={ios} android={android} size={size * 0.5} color={color} />
    </View>
  );
}

/** A small cluster of dots used as decoration. */
export function Sparkle({
  style,
  color,
}: {
  style: StyleProp<ViewStyle>;
  color: string;
}) {
  return (
    <View className="absolute flex-row items-end gap-[3px]" style={style}>
      {[5, 7, 4].map((size, i) => (
        <View
          key={i}
          className="rounded-full"
          style={{
            width: size,
            height: size,
            backgroundColor: color,
            opacity: 0.5 + i * 0.2,
            marginBottom: i === 1 ? 5 : 0,
          }}
        />
      ))}
    </View>
  );
}

/** Adds transparency to a #RRGGBB colour. */
export function withAlpha(hex: string, alpha: number): string {
  const a = Math.round(alpha * 255)
    .toString(16)
    .padStart(2, "0");
  return `${hex}${a}`;
}
