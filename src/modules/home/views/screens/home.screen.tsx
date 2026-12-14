import { StatusBar } from "expo-status-bar";
import { useColorScheme } from "nativewind";
import { Text, View } from "react-native";

import { useHomeViewModel } from "../../viewmodels/home.viewmodel";

export function HomeView() {
  const vm = useHomeViewModel();
  const { colorScheme } = useColorScheme();

  return (
    <View className="flex-1 items-center justify-center bg-background px-6">
      <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />
      <Text
        accessibilityRole="header"
        className="text-center font-sans-bold text-[24px] text-foreground"
      >
        {vm.title}
      </Text>
      <Text className="mt-2 text-center font-sans text-[15px] text-muted-foreground">
        {vm.description}
      </Text>
    </View>
  );
}
