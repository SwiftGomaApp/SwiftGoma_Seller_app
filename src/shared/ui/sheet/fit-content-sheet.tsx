import { useState, type ReactNode } from "react";
import { Platform, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AppSheet } from "./app-sheet";

/** Wait this long after closing a sheet before showing a dialog (iOS shows one at a time). */
export const SHEET_CLOSE_MS = 450;

/** Android draws its drag handle above the content; iOS overlays it. */
const ANDROID_HANDLE_SPACE = 14;

type FitContentSheetProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  /** Close guess of the content height, used until it is measured. */
  estimatedHeight: number;
  children: ReactNode;
};

/** A sheet exactly as tall as its content, with no empty space under it. */
export function FitContentSheet({
  isOpen,
  onOpenChange,
  estimatedHeight,
  children,
}: FitContentSheetProps) {
  const insets = useSafeAreaInsets();
  const [contentHeight, setContentHeight] = useState(estimatedHeight);
  // iOS counts the home-indicator area in the sheet height; Android adds it itself.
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
