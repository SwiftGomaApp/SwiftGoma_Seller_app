import { useState, type ReactNode } from "react";
import { Platform, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AppSheet } from "./app-sheet";

export const SHEET_CLOSE_MS = 450;

const ANDROID_HANDLE_SPACE = 14;

type FitContentSheetProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  estimatedHeight: number;
  children: ReactNode;
};

export function FitContentSheet({
  isOpen,
  onOpenChange,
  estimatedHeight,
  children,
}: FitContentSheetProps) {
  const insets = useSafeAreaInsets();
  const [contentHeight, setContentHeight] = useState(estimatedHeight);
  const sheetHeight =
    contentHeight +
    (Platform.OS === "ios" ? insets.bottom : ANDROID_HANDLE_SPACE);

  return (
    <AppSheet
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      detents={[{ height: sheetHeight }]}
      showDragIndicator
    >
      <View
        className="px-6 pb-6 pt-6"
        onLayout={(e) => {
          const height = Math.ceil(e.nativeEvent.layout.height);
          if (height > 0 && height !== contentHeight) setContentHeight(height);
        }}
      >
        {children}
      </View>
    </AppSheet>
  );
}
