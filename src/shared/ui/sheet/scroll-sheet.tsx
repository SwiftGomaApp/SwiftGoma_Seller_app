import { type ReactNode, useState } from "react";
import { ScrollView, useWindowDimensions, View } from "react-native";

import { AppSheet } from "./app-sheet";
import type { SheetDetent } from "./app-sheet.types";

const MAX_SCREEN_FRACTION = 0.92;

type ScrollSheetProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  header: ReactNode;
  children: ReactNode;
  keyboardShouldPersistTaps?: "always" | "never" | "handled";
};

export function ScrollSheet({
  isOpen,
  onOpenChange,
  header,
  children,
  keyboardShouldPersistTaps,
}: ScrollSheetProps) {
  const { height: windowHeight } = useWindowDimensions();
  const [headerHeight, setHeaderHeight] = useState(0);
  const [contentHeight, setContentHeight] = useState(0);

  const maxHeight = windowHeight * MAX_SCREEN_FRACTION;
  const detents: SheetDetent[] =
    headerHeight > 0 && contentHeight > 0
      ? [{ height: Math.min(headerHeight + contentHeight, maxHeight) }]
      : ["large"];

  return (
    <AppSheet isOpen={isOpen} onOpenChange={onOpenChange} detents={detents}>
      <View className="flex-1">
        <View
          className="px-6 pt-6"
          onLayout={(event) => setHeaderHeight(event.nativeEvent.layout.height)}
        >
          {header}
        </View>
        <ScrollView
          className="flex-1"
          bounces={false}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps={keyboardShouldPersistTaps}
          contentContainerClassName="px-6 pb-6"
          onContentSizeChange={(_, height) => setContentHeight(height)}
        >
          {children}
        </ScrollView>
      </View>
    </AppSheet>
  );
}
