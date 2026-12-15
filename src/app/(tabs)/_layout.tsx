import { NativeTabs } from "expo-router/native-tabs";

import { AuthGuard } from "@/core/auth";
import { useThemeColors } from "@/core/theme";
import { tabLabels } from "@/shared/ui/tab-bar";

export default function TabsLayout() {
  const colors = useThemeColors();

  return (
    <AuthGuard>
      <NativeTabs minimizeBehavior="onScrollDown" tintColor={colors.primary}>
        <NativeTabs.Trigger name="home">
          <NativeTabs.Trigger.Icon
            sf={{ default: "house", selected: "house.fill" }}
            md="home"
          />
          <NativeTabs.Trigger.Label hidden>
            {tabLabels.home}
          </NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>

        <NativeTabs.Trigger name="shop">
          <NativeTabs.Trigger.Icon
            sf={{ default: "storefront", selected: "storefront.fill" }}
            md="storefront"
          />
          <NativeTabs.Trigger.Label hidden>
            {tabLabels.shop}
          </NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>

        <NativeTabs.Trigger name="wallet">
          <NativeTabs.Trigger.Icon
            sf={{ default: "wallet.bifold", selected: "wallet.bifold.fill" }}
            md="account_balance_wallet"
          />
          <NativeTabs.Trigger.Label hidden>
            {tabLabels.wallet}
          </NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
      </NativeTabs>
    </AuthGuard>
  );
}
