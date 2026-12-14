import type { SymbolViewProps } from "expo-symbols";
import type { StyleProp, ViewStyle } from "react-native";

export type ButtonSize = "lg" | "md" | "sm";

export type ButtonIcon = Required<
  Pick<Exclude<SymbolViewProps["name"], string>, "ios" | "android">
>;

type ButtonBaseProps = {
  size?: ButtonSize;
  disabled?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
};

/** A logo or icon shown before the label. */
export type ButtonLeading = {
  /** Image asset, e.g. require("@/assets/images/google.svg"). */
  image: number;
  /** iOS only: an SF Symbol used instead of the image. */
  sfSymbol?: ButtonIcon["ios"];
  /** Colour the image like the label (for one-colour logos). */
  tinted?: boolean;
};

export type LabelButtonProps = ButtonBaseProps & {
  variant?: "default" | "outline" | "danger" | "black";
  leading?: ButtonLeading;
  label: string;
  fullWidth?: boolean;
  loading?: boolean;
};

export type IconButtonProps = ButtonBaseProps & {
  variant: "icon";
  icon: ButtonIcon;
  accessibilityLabel: string;
};

export type ButtonProps = LabelButtonProps | IconButtonProps;
