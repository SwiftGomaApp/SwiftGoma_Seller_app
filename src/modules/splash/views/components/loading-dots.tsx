import { useThemeColors } from "@/core/theme";
import { useEffect } from "react";
import { View } from "react-native";
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";

const DOT_SIZE = 8;
const STAGGER_MS = 160;
const PULSE_MS = 420;
const DIM = 0.3;

function Dot({ index, color }: { index: number; color: string }) {
  const reduceMotion = useReducedMotion();
  const opacity = useSharedValue(reduceMotion ? 1 : DIM);

  useEffect(() => {
    if (reduceMotion) return;
    opacity.set(
      withDelay(
        index * STAGGER_MS,
        withRepeat(
          withSequence(
            withTiming(1, { duration: PULSE_MS }),
            withTiming(DIM, { duration: PULSE_MS }),
          ),
          -1,
        ),
      ),
    );
    return () => cancelAnimation(opacity);
  }, [index, opacity, reduceMotion]);

  const animatedStyle = useAnimatedStyle(() => ({ opacity: opacity.get() }));

  return (
    <Animated.View
      style={[
        {
          width: DOT_SIZE,
          height: DOT_SIZE,
          borderRadius: DOT_SIZE / 2,
          backgroundColor: color,
        },
        animatedStyle,
      ]}
    />
  );
}

export function LoadingDots() {
  const colors = useThemeColors();

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel="Chargement"
      className="flex-row items-center gap-2"
    >
      {[0, 1, 2].map((index) => (
        <Dot key={index} index={index} color={colors.primary} />
      ))}
    </View>
  );
}
