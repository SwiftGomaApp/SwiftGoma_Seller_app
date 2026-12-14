import { StatusBar } from "expo-status-bar";
import { useColorScheme } from "nativewind";
import { Text, View } from "react-native";

import { useThemeColors } from "@/core/theme";
import { Button } from "@/shared/ui/button";
import { DialogFrame } from "@/shared/ui/dialog";
import { LoadingScreen } from "@/shared/ui/loading-screen";

import { useHomeViewModel } from "../../viewmodels/home.viewmodel";

const ACTIVE_GREEN = "#16A34A";

export function HomeView() {
  const vm = useHomeViewModel();
  const colors = useThemeColors();
  const { colorScheme } = useColorScheme();
  const { user, content } = vm;

  if (vm.isLoggingOut || !user) {
    return (
      <>
        <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />
        <LoadingScreen
          label={vm.isLoggingOut ? content.loggingOut : undefined}
        />
      </>
    );
  }

  return (
    <View className="flex-1 items-center justify-center bg-background px-6">
      <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />

      <View className="w-full max-w-[360px] items-center">
        <View className="w-full items-center rounded-3xl border border-border bg-card px-6 py-8">
          <View className="h-[72px] w-[72px] items-center justify-center rounded-full bg-primary">
            <Text className="font-sans-bold text-[26px] text-primary-foreground">
              {vm.initials}
            </Text>
          </View>
          <Text
            accessibilityRole="header"
            className="mt-4 text-center font-sans-bold text-[22px] tracking-[-0.5px] text-foreground"
          >
            {content.greeting(user.name)}
          </Text>
          <Text className="mt-1 text-center font-sans text-[15px] text-muted-foreground">
            {user.email}
          </Text>
          <View className="mt-4 flex-row items-center gap-2 rounded-full bg-muted px-3 py-[6px]">
            <View
              className="h-[8px] w-[8px] rounded-full"
              style={{
                backgroundColor:
                  user.status === "active"
                    ? ACTIVE_GREEN
                    : user.status === "pending"
                      ? colors.primary
                      : colors.destructive,
              }}
            />
            <Text className="font-sans-medium text-[13px] text-foreground">
              {content.status[user.status]}
            </Text>
          </View>
        </View>

        <View className="mt-6 w-full">
          <Button
            label={content.logout}
            variant="outline"
            size="lg"
            fullWidth
            onPress={vm.askLogout}
          />
        </View>
      </View>

      <DialogFrame
        visible={vm.isLogoutConfirmOpen}
        title={content.logoutConfirm.title}
        message={content.logoutConfirm.message}
        onRequestClose={vm.cancelLogout}
        buttons={[
          {
            label: content.logoutConfirm.cancel,
            variant: "cancel",
            onPress: vm.cancelLogout,
          },
          {
            label: content.logoutConfirm.confirm,
            variant: "destructive",
            onPress: vm.logout,
          },
        ]}
      />
    </View>
  );
}
