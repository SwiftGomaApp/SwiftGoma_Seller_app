import { StatusBar } from "expo-status-bar";
import { useColorScheme } from "nativewind";
import type { ComponentType } from "react";
import { Image, Text, useWindowDimensions, View } from "react-native";
import Animated, {
  interpolate,
  interpolateColor,
  useAnimatedReaction,
  useAnimatedRef,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  type SharedValue,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { scheduleOnRN } from "react-native-worklets";

import { useThemeColors } from "@/core/theme";
import { Wordmark } from "@/modules/splash/views/components/wordmark";
import { Button } from "@/shared/ui/button";

import type { OnboardingIllustration } from "../../models/onboarding.model";
import { useOnboardingViewModel } from "../../viewmodels/onboarding.viewmodel";
import { DeliveryIllustration } from "../components/delivery-illustration";
import { PayoutIllustration } from "../components/payout-illustration";
import { ShopIllustration } from "../components/shop-illustration";

const ILLUSTRATIONS: Record<OnboardingIllustration, ComponentType> = {
  shop: ShopIllustration,
  delivery: DeliveryIllustration,
  payout: PayoutIllustration,
};

export function OnboardingView() {
  const vm = useOnboardingViewModel();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { colorScheme } = useColorScheme();

  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const scrollX = useSharedValue(0);

  const onScroll = useAnimatedScrollHandler((e) => {
    scrollX.set(e.contentOffset.x);
  });

  useAnimatedReaction(
    () => Math.round(scrollX.get() / width),
    (page, previous) => {
      if (page !== previous) scheduleOnRN(vm.setIndex, page);
    },
  );

  const onPress = () => {
    if (vm.isLast) {
      vm.finish();
      return;
    }
    scrollRef.current?.scrollTo({ x: (vm.index + 1) * width, animated: true });
  };

  return (
    <View
      className="flex-1 bg-background"
      style={{ paddingTop: insets.top + 16, paddingBottom: insets.bottom + 16 }}
    >
      <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />

      <View className="flex-row items-end justify-center">
        <Image
          source={require("@/assets/images/logo.png")}
          // style={{ width: 22, height: 22, marginBottom: 3 }}
          resizeMode="contain"
          accessibilityLabel="SwiftGoma"
        />
        <View className="flex-row items-end pl-[5px]">
          <Wordmark />
        </View>
      </View>

      <Animated.ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        bounces={false}
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        className="flex-1"
      >
        {vm.slides.map((slide) => {
          const Illustration = ILLUSTRATIONS[slide.key];
          return (
            <View key={slide.key} style={{ width }} className="flex-1 px-6">
              <View className="flex-1 pb-0 pt-4">
                <Illustration />
              </View>
              <Text
                accessibilityRole="header"
                className="text-center font-sans-bold text-[28px] leading-[34px] tracking-[-0.8px] text-foreground"
              >
                {slide.title}
              </Text>
              <Text className="mb-20 mt-3 text-center font-sans text-[15px] leading-[22px] text-muted-foreground">
                {slide.description}
              </Text>
            </View>
          );
        })}
      </Animated.ScrollView>

      <View className="mt-4 flex-row items-center justify-center gap-[6px]">
        {vm.slides.map((slide, i) => (
          <Dot key={slide.key} index={i} scrollX={scrollX} width={width} />
        ))}
      </View>

      <View className="mt-8 items-center">
        <View style={{ width: 200 }}>
          <Button
            label={vm.buttonLabel}
            size="lg"
            fullWidth
            onPress={onPress}
          />
        </View>
      </View>
    </View>
  );
}

function Dot({
  index,
  scrollX,
  width,
}: {
  index: number;
  scrollX: SharedValue<number>;
  width: number;
}) {
  const colors = useThemeColors();

  const style = useAnimatedStyle(() => {
    const range = [(index - 1) * width, index * width, (index + 1) * width];
    return {
      width: interpolate(scrollX.get(), range, [7, 22, 7], "clamp"),
      backgroundColor: interpolateColor(scrollX.get(), range, [
        colors.border,
        colors.primary,
        colors.border,
      ]),
    };
  });

  return <Animated.View className="h-[7px] rounded-full" style={style} />;
}
