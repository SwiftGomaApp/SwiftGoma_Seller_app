import { StatusBar } from "expo-status-bar";
import { SymbolView } from "expo-symbols";
import { BlurTargetView, BlurView } from "expo-blur";
import { useColorScheme } from "nativewind";
import { useRef, type ComponentRef } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useThemeColors } from "@/core/theme";
import { Button } from "@/shared/ui/button";
import { DialogFrame } from "@/shared/ui/dialog";
import { GlassIconButton } from "@/shared/ui/glass-icon-button";
import { LoadingScreen } from "@/shared/ui/loading-screen";
import { ComingSoonSheet } from "@/shared/ui/sheet";

import { useHomeViewModel } from "../../viewmodels/home.viewmodel";

const ACTIVE_GREEN = "#16A34A";
const BAR_PADDING = 8;
const BAR_BUTTON = 44;
const BLUR_AFTER = 24;

export function HomeView() {
  const vm = useHomeViewModel();
  const colors = useThemeColors();
  const { colorScheme } = useColorScheme();
  const insets = useSafeAreaInsets();
  const isDark = colorScheme === "dark";
  const barHeight = insets.top + BAR_PADDING * 2 + BAR_BUTTON;
  const blurTarget = useRef<ComponentRef<typeof View>>(null);
  const scrollY = useSharedValue(0);
  const onScroll = useAnimatedScrollHandler((e) => {
    scrollY.value = e.contentOffset.y;
  });
  const barBackgroundStyle = useAnimatedStyle(() => ({
    opacity: interpolate(scrollY.value, [0, BLUR_AFTER], [0, 1], "clamp"),
  }));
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
    <View className="flex-1 bg-background">
      <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />

      <BlurTargetView ref={blurTarget} className="flex-1 bg-background">
        <Animated.ScrollView
          onScroll={onScroll}
          scrollEventThrottle={16}
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: "center",
            paddingTop: barHeight + 16,
            paddingBottom: insets.bottom + 100,
            paddingHorizontal: 24,
          }}
        >
          <View className="w-full max-w-[360px] items-center self-center">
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
        </Animated.ScrollView>
      </BlurTargetView>

      <View
        pointerEvents="box-none"
        className="absolute left-0 right-0 top-0"
        style={{ height: barHeight }}
      >
        <Animated.View
          pointerEvents="none"
          style={[StyleSheet.absoluteFill, barBackgroundStyle]}
        >
          <BlurView
            blurTarget={blurTarget}
            blurMethod="dimezisBlurViewSdk31Plus"
            tint={
              isDark
                ? "systemUltraThinMaterialDark"
                : "systemUltraThinMaterialLight"
            }
            intensity={30}
            style={StyleSheet.absoluteFill}
          />
          <View
            className="absolute bottom-0 left-0 right-0 bg-border"
            style={{ height: StyleSheet.hairlineWidth }}
          />
        </Animated.View>
        <View
          pointerEvents="box-none"
          className="flex-row items-center justify-between px-5"
          style={{ paddingTop: insets.top + BAR_PADDING }}
        >
          <GlassIconButton
            label={content.account}
            onPress={() => vm.setAccountOpen(true)}
          >
            <SymbolView
              name={{ ios: "person.crop.circle", android: "account_circle" }}
              size={22}
              tintColor={colors.foreground}
            />
          </GlassIconButton>
          <GlassIconButton
            label={content.notifications}
            onPress={() => vm.setNotificationsOpen(true)}
          >
            <SymbolView
              name={{ ios: "bell", android: "notifications" }}
              size={22}
              tintColor={colors.foreground}
            />
          </GlassIconButton>
        </View>
      </View>

      <ComingSoonSheet
        isOpen={vm.isAccountOpen}
        onOpenChange={vm.setAccountOpen}
        title={content.account}
        icon={
          <SymbolView
            name={{ ios: "person.crop.circle", android: "account_circle" }}
            size={22}
            tintColor={colors.foreground}
          />
        }
      />
      <ComingSoonSheet
        isOpen={vm.isNotificationsOpen}
        onOpenChange={vm.setNotificationsOpen}
        title={content.notifications}
        icon={
          <SymbolView
            name={{ ios: "bell", android: "notifications" }}
            size={22}
            tintColor={colors.foreground}
          />
        }
      />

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
