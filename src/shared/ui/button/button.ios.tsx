import {
  HStack,
  Host,
  ProgressView,
  RNHostView,
  Button as SwiftButton,
  Image as SwiftImage,
  Text,
} from "@expo/ui/swift-ui";
import {
  buttonBorderShape,
  buttonStyle,
  controlSize,
  disabled as disabledModifier,
  foregroundStyle,
  frame,
  labelStyle,
  tint,
} from "@expo/ui/swift-ui/modifiers";
import { Image } from "expo-image";
import { useColorScheme } from "nativewind";
import { Platform } from "react-native";

import { useThemeColors } from "@/core/theme";

import type { ButtonProps, ButtonSize } from "./button.types";

const controlSizes = {
  lg: "large",
  md: "regular",
  sm: "small",
} as const satisfies Record<ButtonSize, "large" | "regular" | "small">;

const SUPPORTS_LIQUID_GLASS = parseInt(String(Platform.Version), 10) >= 26;

const styles = SUPPORTS_LIQUID_GLASS
  ? ({ prominent: "glassProminent", regular: "glass" } as const)
  : ({ prominent: "borderedProminent", regular: "bordered" } as const);

export function Button(props: ButtonProps) {
  const { size = "md", disabled = false, onPress, style } = props;
  const colors = useThemeColors();
  const { colorScheme } = useColorScheme();
  const hostScheme = colorScheme === "dark" ? "dark" : "light";

  const common = () => [
    controlSize(controlSizes[size]),
    disabledModifier(disabled),
  ];

  if (props.variant === "icon") {
    const accent = colors.secondaryForeground;

    return (
      <Host
        matchContents
        colorScheme={hostScheme}
        seedColor={accent}
        style={[{ alignSelf: "flex-start" }, style]}
      >
        <SwiftButton
          label={props.accessibilityLabel}
          systemImage={props.icon.ios}
          onPress={onPress}
          modifiers={[
            buttonStyle(styles.regular),
            buttonBorderShape("circle"),
            labelStyle("iconOnly"),
            tint(accent),
            ...common(),
          ]}
        />
      </Host>
    );
  }

  const {
    label,
    variant = "default",
    fullWidth = false,
    loading = false,
    leading,
  } = props;

  const accent =
    variant === "danger"
      ? colors.destructive
      : variant === "outline" || variant === "black"
        ? colors.foreground
        : colors.primary;

  const spinnerColor =
    variant === "outline"
      ? colors.foreground
      : variant === "danger"
        ? colorScheme === "dark"
          ? colors.background
          : "#FFFFFF"
        : variant === "black"
          ? colors.background
          : colors.primaryForeground;

  // The black button inverts in dark mode, so its label colour is set explicitly.
  const labelColor = variant === "black" ? colors.background : undefined;
  const labelModifiers = labelColor ? [foregroundStyle(labelColor)] : [];

  const modifiers = [
    buttonStyle(variant === "outline" ? styles.regular : styles.prominent),
    buttonBorderShape("capsule"),
    tint(accent),
    ...common(),
  ];

  const showChildren = fullWidth || loading || !!leading || !!labelColor;
  const fill = fullWidth ? [frame({ maxWidth: Infinity })] : [];

  const leadingView = !leading ? null : leading.sfSymbol ? (
    <SwiftImage
      systemName={leading.sfSymbol}
      size={17}
      color={labelColor ?? spinnerColor}
    />
  ) : (
    <RNHostView matchContents>
      <Image
        source={leading.image}
        contentFit="contain"
        tintColor={leading.tinted ? (labelColor ?? spinnerColor) : undefined}
        style={{ width: 18, height: 18 }}
      />
    </RNHostView>
  );

  return (
    <Host
      matchContents={fullWidth ? { vertical: true } : true}
      colorScheme={hostScheme}
      seedColor={accent}
      style={[
        fullWidth ? { width: "100%" } : { alignSelf: "flex-start" },
        style,
      ]}
    >
      {showChildren ? (
        <SwiftButton
          onPress={loading ? undefined : onPress}
          modifiers={modifiers}
        >
          {loading ? (
            <ProgressView
              modifiers={[controlSize("regular"), tint(spinnerColor), ...fill]}
            />
          ) : leadingView ? (
            <HStack spacing={10} modifiers={fill}>
              {leadingView}
              <Text modifiers={labelModifiers}>{label}</Text>
            </HStack>
          ) : (
            <Text modifiers={[...fill, ...labelModifiers]}>{label}</Text>
          )}
        </SwiftButton>
      ) : (
        <SwiftButton label={label} onPress={onPress} modifiers={modifiers} />
      )}
    </Host>
  );
}
