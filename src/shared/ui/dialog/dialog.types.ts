import type { ReactNode } from "react";

export type DialogButtonVariant = "default" | "cancel" | "destructive";

export type DialogButton = {
  label: string;
  onPress: () => void;
  variant?: DialogButtonVariant;
  disabled?: boolean;
  loading?: boolean;
};

export type DialogFrameProps = {
  visible: boolean;
  title: string;
  message?: string;
  buttons: DialogButton[];
  onRequestClose?: () => void;
  dismissible?: boolean;
  onShow?: () => void;
  children?: ReactNode;
};
