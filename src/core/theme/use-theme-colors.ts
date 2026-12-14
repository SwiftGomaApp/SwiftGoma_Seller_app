import { useColorScheme } from "nativewind";

import { darkColors, lightColors, type ThemeColors } from "./colors";

export function useThemeColors(): ThemeColors {
  const { colorScheme } = useColorScheme();
  return colorScheme === "dark" ? darkColors : lightColors;
}
