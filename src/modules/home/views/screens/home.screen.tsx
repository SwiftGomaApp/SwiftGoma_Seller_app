import { StatusBar } from "expo-status-bar";
import { useColorScheme } from "nativewind";
import { Text, View } from "react-native";

import { Button } from "@/shared/ui/button";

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

      {/* Buttons preview */}
      <View className="mt-10 w-full gap-3">
        <Button label="Continuer" size="lg" fullWidth />
        <Button label="Annuler" variant="outline" size="lg" fullWidth />
        <Button label="Supprimer" variant="danger" size="lg" fullWidth />
        <Button label="Chargement" size="lg" fullWidth loading />

        <View className="mt-2 flex-row items-center justify-center gap-3">
          <Button label="Petit" size="sm" />
          <Button label="Désactivé" disabled />
          <Button
            variant="icon"
            icon={{ ios: "bell", android: "notifications" }}
            accessibilityLabel="Notifications"
          />
        </View>
      </View>
    </View>
  );
}
