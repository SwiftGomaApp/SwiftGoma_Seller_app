import { StatusBar } from "expo-status-bar";
import { useColorScheme } from "nativewind";
import { Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/shared/ui/button";

import { useSellerOnlyViewModel } from "../../viewmodels/seller-only.viewmodel";
import { SellerOnlyIllustration } from "../components/seller-only-illustration";

export function SellerOnlyView() {
  const vm = useSellerOnlyViewModel();
  const { colorScheme } = useColorScheme();
  const insets = useSafeAreaInsets();
  const { content } = vm;

  return (
    <View
      className="flex-1 bg-background px-5"
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom + 16 }}
    >
      <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />

      <View className="flex-1 items-center justify-center px-2">
        <View style={{ width: "100%", maxWidth: 300, aspectRatio: 320 / 300 }}>
          <SellerOnlyIllustration />
        </View>
        <Text
          accessibilityRole="header"
          className="mt-6 text-center font-sans-semibold text-[20px] text-foreground"
        >
          {content.title}
        </Text>
        <Text className="mt-2 max-w-[340px] text-center font-sans text-[15px] leading-[22px] text-muted-foreground">
          {content.message}
        </Text>
      </View>

      <View className="gap-3">
        <Button
          label={content.createAccount}
          size="lg"
          fullWidth
          onPress={vm.createAccount}
        />
        <Button
          label={content.useAnotherAccount}
          variant="outline"
          size="lg"
          fullWidth
          onPress={vm.useAnotherAccount}
        />
      </View>
    </View>
  );
}
