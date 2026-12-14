import DateTimePicker, {
  DateTimePickerAndroid,
} from "@react-native-community/datetimepicker";
import { SymbolView } from "expo-symbols";
import { useColorScheme } from "nativewind";
import { useState } from "react";
import { Platform, Pressable, Text, View } from "react-native";

import { useThemeColors } from "@/core/theme";

type BirthDateFieldProps = {
  label: string;
  placeholder: string;
  value: Date | null;
  onChange: (date: Date) => void;
  /** Date shown when the picker opens and nothing is chosen yet. */
  defaultDate: Date;
  maximumDate: Date;
  error?: string | null;
};

function formatDate(date: Date): string {
  return date.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/**
 * Android: opens the system date dialog.
 * iOS: shows the native date wheel under the field.
 */
export function BirthDateField({
  label,
  placeholder,
  value,
  onChange,
  defaultDate,
  maximumDate,
  error,
}: BirthDateFieldProps) {
  const colors = useThemeColors();
  const { colorScheme } = useColorScheme();
  const [wheelOpen, setWheelOpen] = useState(false);

  const open = () => {
    if (Platform.OS === "android") {
      DateTimePickerAndroid.open({
        value: value ?? defaultDate,
        mode: "date",
        maximumDate,
        title: label,
        design: "material",
        startOnYearSelection: true,
        positiveButton: { label: "OK" },
        negativeButton: { label: "Annuler" },
        onValueChange: (_event, date) => onChange(date),
      });
      return;
    }
    if (!value) onChange(defaultDate);
    setWheelOpen((isOpen) => !isOpen);
  };

  return (
    <View>
      <Text className="mb-2 font-sans-medium text-[13px] text-foreground">
        {label}
      </Text>
      <Pressable
        onPress={open}
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityValue={{ text: value ? formatDate(value) : placeholder }}
        className="h-[50px] flex-row items-center justify-between rounded-2xl border bg-muted px-4"
        style={{ borderColor: error ? colors.destructive : colors.border }}
      >
        <Text
          className={`font-sans text-[15px] ${value ? "text-foreground" : "text-muted-foreground"}`}
        >
          {value ? formatDate(value) : placeholder}
        </Text>
        <SymbolView
          name={{
            ios: "calendar",
            android: "calendar_month",
            web: "calendar_month",
          }}
          size={18}
          tintColor={colors.mutedForeground}
        />
      </Pressable>

      {Platform.OS === "ios" && wheelOpen ? (
        <DateTimePicker
          value={value ?? defaultDate}
          mode="date"
          display="spinner"
          locale="fr-FR"
          maximumDate={maximumDate}
          themeVariant={colorScheme === "dark" ? "dark" : "light"}
          onValueChange={(_event, date) => onChange(date)}
        />
      ) : null}

      {error ? (
        <Text className="mt-2 font-sans text-[12px] text-destructive">
          {error}
        </Text>
      ) : null}
    </View>
  );
}
