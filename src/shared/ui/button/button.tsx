import { Image } from "expo-image";
import { SymbolView } from "expo-symbols";
import { useColorScheme } from "nativewind";
import { ActivityIndicator, Pressable, Text } from "react-native";

import { useThemeColors } from "@/core/theme";

import type { ButtonProps, ButtonSize } from "./button.types";

const sizes: Record<
  ButtonSize,
  { box: string; text: string; icon: string; iconSize: number }
> = {
  lg: {
    box: "h-[46px] px-5",
    text: "text-[15px]",
    icon: "h-[46px] w-[46px]",
    iconSize: 22,
  },
  md: {
    box: "h-[40px] px-4",
    text: "text-[14px]",
    icon: "h-[40px] w-[40px]",
    iconSize: 20,
  },
  sm: {
    box: "h-[32px] px-3.5",
    text: "text-[13px]",
    icon: "h-[32px] w-[32px]",
    iconSize: 16,
  },
};

const variants = {
  default: {
    box: "bg-primary active:bg-primary/90",
    text: "text-primary-foreground",
  },
  outline: {
    box: "border border-input bg-background active:bg-accent",
    text: "text-foreground",
  },
  danger: {
    box: "bg-destructive active:bg-destructive/90",
    text: "text-white dark:text-background",
  },
  black: {
    box: "bg-foreground active:bg-foreground/90",
    text: "text-background",
  },
};

export function Button(props: ButtonProps) {
  const { size = "md", disabled = false, onPress, style } = props;
  const colors = useThemeColors();
  const s = sizes[size];
  const hitSlop = size === "sm" ? 6 : 0;
  const { colorScheme } = useColorScheme();

  if (props.variant === "icon") {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={props.accessibilityLabel}
        accessibilityState={{ disabled }}
        disabled={disabled}
        hitSlop={hitSlop}
        onPress={onPress}
        className={`items-center justify-center self-start rounded-full bg-secondary active:bg-secondary/80 ${s.icon} ${disabled ? "opacity-50" : ""}`}
        style={style}
      >
        <SymbolView
          name={{
            ios: props.icon.ios,
            android: props.icon.android,
            web: props.icon.android,
          }}
          size={s.iconSize}
          tintColor={colors.secondaryForeground}
        />
      </Pressable>
    );
  }

  const {
    label,
    variant = "default",
    fullWidth = false,
    loading = false,
    leading,
  } = props;
  const v = variants[variant];
  const indicatorColor =
    variant === "default"
      ? colors.primaryForeground
      : variant === "danger"
        ? colorScheme === "dark"
          ? colors.background
          : "#FFFFFF"
        : variant === "black"
          ? colors.background
          : colors.foreground;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || loading }}
      disabled={disabled || loading}
      hitSlop={hitSlop}
      onPress={onPress}
      className={`flex-row items-center justify-center rounded-full ${s.box} ${v.box} ${fullWidth ? "w-full" : "self-start"} ${disabled ? "opacity-50" : ""}`}
      style={style}
    >
      {loading ? (
        <ActivityIndicator size="small" color={indicatorColor} />
      ) : (
        <>
          {leading ? (
            <Image
              source={leading.image}
              contentFit="contain"
              tintColor={leading.tinted ? indicatorColor : undefined}
              style={{ width: 18, height: 18, marginRight: 10 }}
            />
          ) : null}
          <Text
            numberOfLines={1}
            className={`font-sans-semibold ${s.text} ${v.text}`}
          >
            {label}
          </Text>
        </>
      )}
    </Pressable>
  );
}
