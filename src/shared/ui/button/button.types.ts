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

export type ButtonLeading = {
  image: number;
  sfSymbol?: ButtonIcon["ios"];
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
