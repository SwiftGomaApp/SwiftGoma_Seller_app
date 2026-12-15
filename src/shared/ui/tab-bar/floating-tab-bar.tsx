import type { BottomTabBarProps } from "expo-router/js-tabs";
import { useColorScheme } from "nativewind";
import { Pressable, StyleSheet, View } from "react-native";

import { useThemeColors } from "@/core/theme";

const BAR_HEIGHT = 62;
const BAR_PADDING = 4;
const SIDE_MARGIN = 20;
const ICON_SIZE = 24;

export function FloatingTabBar({
  state,
  descriptors,
  emitter,
  navigateToTab,
  insets,
}: BottomTabBarProps) {
  const colors = useThemeColors();
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === "dark";

  const selectedFill = isDark
    ? "rgba(255, 255, 255, 0.12)"
    : "rgba(0, 0, 0, 0.07)";

  const tabs = state.routes
    .map((route, index) => ({ route, index }))
    .filter(
      ({ route }) =>
        StyleSheet.flatten(descriptors[route.key].options.tabBarItemStyle)
          ?.display !== "none",
    );

  const press = (routeKey: string, focused: boolean) => {
    const event = emitter.emit({
      type: "tabPress",
      target: routeKey,
      canPreventDefault: true,
    });
    if (!focused && !event.defaultPrevented) navigateToTab(routeKey);
  };

  return (
    <View
      pointerEvents="box-none"
      style={{
        position: "absolute",
        left: SIDE_MARGIN,
        right: SIDE_MARGIN,
        bottom: Math.max(insets.bottom - 12, 12),
      }}
    >
      <View
        style={{
          height: BAR_HEIGHT,
          borderRadius: BAR_HEIGHT / 2,
          padding: BAR_PADDING,
          flexDirection: "row",
          backgroundColor: isDark ? colors.card : "rgba(255, 255, 255, 0.96)",
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: colors.border,
          boxShadow: isDark
            ? "0 8px 24px rgba(0, 0, 0, 0.45)"
            : "0 8px 24px rgba(0, 0, 0, 0.12)",
        }}
      >
        {tabs.map(({ route, index }) => {
          const { options } = descriptors[route.key];
          const focused = state.index === index;
          const color = focused ? colors.primary : colors.foreground;

          return (
            <Pressable
              key={route.key}
              accessibilityRole="tab"
              accessibilityState={{ selected: focused }}
              accessibilityLabel={
                options.tabBarAccessibilityLabel ?? options.title
              }
              onPress={() => press(route.key, focused)}
              onLongPress={() =>
                emitter.emit({ type: "tabLongPress", target: route.key })
              }
              className="flex-1 active:opacity-70"
            >
              <View
                style={{
                  flex: 1,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <View
                  pointerEvents="none"
                  style={[
                    StyleSheet.absoluteFill,
                    {
                      borderRadius: (BAR_HEIGHT - BAR_PADDING * 2) / 2,
                      backgroundColor: selectedFill,
                      opacity: focused ? 1 : 0,
                    },
                  ]}
                />
                {options.tabBarIcon?.({ focused, color, size: ICON_SIZE })}
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
