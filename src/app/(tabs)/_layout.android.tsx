import { Tabs } from "expo-router/js-tabs";
import { SymbolView } from "expo-symbols";

import { AuthGuard } from "@/core/auth";
import { FloatingTabBar, tabLabels } from "@/shared/ui/tab-bar";

export default function TabsLayout() {
  return (
    <AuthGuard>
      <Tabs
        tabBar={(props) => <FloatingTabBar {...props} />}
        screenOptions={{ headerShown: false }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: tabLabels.home,
            tabBarIcon: ({ color, size }) => (
              <SymbolView
                name={{ android: "home" }}
                size={size}
                tintColor={color}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="shop"
          options={{
            title: tabLabels.shop,
            tabBarIcon: ({ color, size }) => (
              <SymbolView
                name={{ android: "storefront" }}
                size={size}
                tintColor={color}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="wallet"
          options={{
            title: tabLabels.wallet,
            tabBarIcon: ({ color, size }) => (
              <SymbolView
                name={{ android: "account_balance_wallet" }}
                size={size}
                tintColor={color}
              />
            ),
          }}
        />
      </Tabs>
    </AuthGuard>
  );
}
