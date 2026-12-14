import {
  ActivityIndicator,
  Platform,
  Pressable,
  Text,
  View,
} from "react-native";

import { type ThemeColors, useThemeColors } from "@/core/theme";

import type { DialogButton, DialogButtonVariant } from "./dialog.types";

function variantColor(
  variant: DialogButtonVariant | undefined,
  colors: ThemeColors,
) {
  if (variant === "destructive") return colors.destructive;
  if (variant === "cancel" && Platform.OS === "ios") return colors.foreground;
  return colors.primary;
}

export function ButtonRow({ buttons }: { buttons: DialogButton[] }) {
  const colors = useThemeColors();

  if (Platform.OS === "ios") {
    const primaryButtons = buttons.filter((b) => b.variant !== "cancel");
    const cancelButtons = buttons.filter((b) => b.variant === "cancel");

    return (
      <View className="gap-[10px] px-[16px] pb-[20px] pt-[4px]">
        {primaryButtons.map((button) => (
          <Pressable
            key={button.label}
            disabled={button.disabled || button.loading}
            onPress={button.onPress}
            className={`h-[50px] items-center justify-center rounded-full active:opacity-80 ${
              button.disabled ? "opacity-40" : ""
            }`}
            style={{
              backgroundColor:
                button.variant === "destructive"
                  ? colors.destructive
                  : colors.primary,
            }}
          >
            {button.loading ? (
              <ActivityIndicator
                size="small"
                color={colors.primaryForeground}
                style={{ transform: [{ scale: 0.8 }] }}
              />
            ) : (
              <Text
                numberOfLines={1}
                className="font-sans-semibold text-[17px]"
                style={{ color: colors.primaryForeground }}
              >
                {button.label}
              </Text>
            )}
          </Pressable>
        ))}
        {cancelButtons.map((button) => (
          <Pressable
            key={button.label}
            disabled={button.disabled || button.loading}
            onPress={button.onPress}
            className={`h-[44px] items-center justify-center ${
              button.disabled ? "opacity-40" : ""
            }`}
          >
            <Text
              numberOfLines={1}
              className="font-sans text-[17px] text-foreground"
            >
              {button.label}
            </Text>
          </Pressable>
        ))}
      </View>
    );
  }

  return (
    <View className="flex-row justify-end gap-[8px] px-[12px] pb-[12px] pt-[4px]">
      {buttons.map((button) => (
        <Pressable
          key={button.label}
          disabled={button.disabled || button.loading}
          onPress={button.onPress}
          className={`rounded-[8px] px-[12px] py-[8px] active:bg-accent ${
            button.disabled ? "opacity-40" : ""
          }`}
        >
          {button.loading ? (
            <ActivityIndicator
              size="small"
              color={variantColor(button.variant, colors)}
              style={{ transform: [{ scale: 0.7 }] }}
            />
          ) : (
            <Text
              numberOfLines={1}
              className="font-sans-semibold text-[14px]"
              style={{
                color: variantColor(button.variant, colors),
                textTransform: "uppercase",
              }}
            >
              {button.label}
            </Text>
          )}
        </Pressable>
      ))}
    </View>
  );
}
