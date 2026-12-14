import type { ReactNode } from "react";
import { Text, View } from "react-native";

import { AppSheet } from "./app-sheet";
import { SheetHeader } from "./sheet-header";

type ComingSoonSheetProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  icon: ReactNode;
  title: string;
  description?: string;
};

export function ComingSoonSheet({
  isOpen,
  onOpenChange,
  icon,
  title,
  description,
}: ComingSoonSheetProps) {
  return (
    <AppSheet isOpen={isOpen} onOpenChange={onOpenChange} detents={["medium"]}>
      <View className="flex-1 px-6 pt-6">
        <SheetHeader
          icon={icon}
          title={title}
          description={description}
          onClose={() => onOpenChange(false)}
        />
        <View className="flex-1 items-center justify-center">
          <Text className="font-sans-semibold text-[16px] text-muted-foreground">
            Bientôt disponible
          </Text>
        </View>
      </View>
    </AppSheet>
  );
}
