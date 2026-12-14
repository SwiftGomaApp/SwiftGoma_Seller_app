import { SymbolView } from "expo-symbols";
import { useRef } from "react";
import { Pressable, Text, View, type TextInputInstance } from "react-native";

import { useThemeColors } from "@/core/theme";
import { FormField } from "@/shared/ui/auth";
import { Button } from "@/shared/ui/button";
import { FitContentSheet, SheetHeader } from "@/shared/ui/sheet";

import type { EmailLoginMode, loginContent } from "../../models/login.model";

/** Close estimate of the content height, refined once it is measured. */
const ESTIMATED_CONTENT_HEIGHT = 330;

type LoginSheetProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  content: (typeof loginContent)["sheet"];
  mode: EmailLoginMode;
  onToggleMode: () => void;
  email: string;
  onEmailChange: (email: string) => void;
  password: string;
  onPasswordChange: (password: string) => void;
  passwordVisible: boolean;
  onTogglePasswordVisible: () => void;
  onForgotPassword: () => void;
  canSubmit: boolean;
  onSubmit: () => void;
};

/** Email login: by default we send a code; a link switches to email + password. */
export function LoginSheet({
  isOpen,
  onOpenChange,
  content,
  mode,
  onToggleMode,
  email,
  onEmailChange,
  password,
  onPasswordChange,
  passwordVisible,
  onTogglePasswordVisible,
  onForgotPassword,
  canSubmit,
  onSubmit,
}: LoginSheetProps) {
  const colors = useThemeColors();
  const passwordRef = useRef<TextInputInstance>(null);
  const withPassword = mode === "password";

  return (
    <FitContentSheet
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      estimatedHeight={ESTIMATED_CONTENT_HEIGHT}
    >
      <SheetHeader
        icon={
          <SymbolView
            name={
              withPassword
                ? { ios: "lock.fill", android: "lock", web: "lock" }
                : { ios: "envelope.fill", android: "mail", web: "mail" }
            }
            size={22}
            tintColor={colors.foreground}
          />
        }
        title={content.title}
        description={content.descriptions[mode]}
        onClose={() => onOpenChange(false)}
      />

      <View className="mt-2 gap-4">
        <FormField
          label={content.emailLabel}
          value={email}
          onChangeText={onEmailChange}
          placeholder={content.emailPlaceholder}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          // "username" is the hint iCloud Keychain and Google Password
          // Manager use to fill the saved login for seller.swiftgoma.com.
          autoComplete="username"
          textContentType="username"
          importantForAutofill="yes"
          returnKeyType={withPassword ? "next" : "done"}
          submitBehavior={withPassword ? "submit" : "blurAndSubmit"}
          onSubmitEditing={() =>
            withPassword ? passwordRef.current?.focus() : onSubmit()
          }
        />

        {withPassword ? (
          <FormField
            inputRef={passwordRef}
            label={content.passwordLabel}
            value={password}
            onChangeText={onPasswordChange}
            placeholder={content.passwordPlaceholder}
            secureTextEntry={!passwordVisible}
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="current-password"
            textContentType="password"
            importantForAutofill="yes"
            returnKeyType="done"
            onSubmitEditing={onSubmit}
            trailing={
              <Pressable
                onPress={onTogglePasswordVisible}
                accessibilityRole="button"
                accessibilityLabel={
                  passwordVisible ? content.hidePassword : content.showPassword
                }
                hitSlop={8}
                className="h-9 w-9 items-center justify-center"
              >
                <SymbolView
                  name={
                    passwordVisible
                      ? {
                          ios: "eye.slash",
                          android: "visibility_off",
                          web: "visibility_off",
                        }
                      : {
                          ios: "eye",
                          android: "visibility",
                          web: "visibility",
                        }
                  }
                  size={18}
                  tintColor={colors.mutedForeground}
                />
              </Pressable>
            }
          />
        ) : null}
      </View>

      {withPassword ? (
        <Pressable
          onPress={onForgotPassword}
          accessibilityRole="link"
          hitSlop={8}
          className="mt-3 self-end"
        >
          <Text className="font-sans-medium text-[13px] text-primary">
            {content.forgotPassword}
          </Text>
        </Pressable>
      ) : null}

      <Button
        label={content.submit[mode]}
        size="lg"
        fullWidth
        disabled={!canSubmit}
        onPress={onSubmit}
        style={{ marginTop: 24 }}
      />

      <Pressable
        onPress={onToggleMode}
        accessibilityRole="button"
        hitSlop={8}
        className="mt-4 items-center"
      >
        <Text className="font-sans-semibold text-[14px] text-primary">
          {content.switchTo[mode]}
        </Text>
      </Pressable>
    </FitContentSheet>
  );
}
