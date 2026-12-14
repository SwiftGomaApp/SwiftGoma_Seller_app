import { StatusBar } from "expo-status-bar";
import { useColorScheme } from "nativewind";
import { View } from "react-native";

import { Button } from "@/shared/ui/button";

import { useHomeViewModel } from "../../viewmodels/home.viewmodel";

export function HomeView() {
  const vm = useHomeViewModel();
  const { colorScheme } = useColorScheme();

  return (
    <View className="flex-1 items-center justify-center bg-background px-6">
      <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />
      <Button label={vm.loginLabel} size="lg" onPress={vm.goToLogin} />
    </View>
  );
}
