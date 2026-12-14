import { SymbolView } from "expo-symbols";
import { useRef, useState } from "react";
import { View, type TextInputInstance } from "react-native";

import { useThemeColors } from "@/core/theme";
import { FormField } from "@/shared/ui/auth";
import { Button } from "@/shared/ui/button";
import { FitContentSheet, SheetHeader } from "@/shared/ui/sheet";

import {
  defaultBirthDate,
  type registerContent,
  type SignUpMethod,
} from "../../models/register.model";
import { BirthDateField } from "./birth-date-field";
import { TermsCheckbox } from "./terms-checkbox";

/** Close estimate of the content height, refined once it is measured. */
const ESTIMATED_CONTENT_HEIGHT = 500;

type SignUpSheetProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  method: SignUpMethod;
  content: (typeof registerContent)["sheet"];
  name: string;
  onNameChange: (name: string) => void;
  email: string;
  onEmailChange: (email: string) => void;
  birthDate: Date | null;
  onBirthDateChange: (date: Date) => void;
  birthDateError: string | null;
  acceptedTerms: boolean;
  onAcceptedTermsChange: (accepted: boolean) => void;
  canSubmit: boolean;
  onSubmit: () => void;
};

/** Email sign-up asks for name and email; every method asks for birth date and terms. */
export function SignUpSheet({
  isOpen,
  onOpenChange,
  method,
  content,
  name,
  onNameChange,
  email,
  onEmailChange,
  birthDate,
  onBirthDateChange,
  birthDateError,
  acceptedTerms,
  onAcceptedTermsChange,
  canSubmit,
  onSubmit,
}: SignUpSheetProps) {
  const colors = useThemeColors();
  const emailRef = useRef<TextInputInstance>(null);
  const [today] = useState(() => new Date());
  const isEmail = method === "email";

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
              isEmail
                ? { ios: "envelope.fill", android: "mail", web: "mail" }
                : {
                    ios: "person.crop.circle.badge.plus",
                    android: "person_add",
                    web: "person_add",
                  }
            }
            size={22}
            tintColor={colors.foreground}
          />
        }
        title={content.titles[method]}
        description={
          isEmail ? content.descriptions.email : content.descriptions.social
        }
        onClose={() => onOpenChange(false)}
      />

      <View className="mt-2 gap-4">
        {isEmail ? (
          <>
            <FormField
              label={content.nameLabel}
              value={name}
              onChangeText={onNameChange}
              placeholder={content.namePlaceholder}
              autoCapitalize="words"
              autoComplete="name"
              textContentType="name"
              returnKeyType="next"
              submitBehavior="submit"
              onSubmitEditing={() => emailRef.current?.focus()}
            />
            <FormField
              inputRef={emailRef}
              label={content.emailLabel}
              value={email}
              onChangeText={onEmailChange}
              placeholder={content.emailPlaceholder}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              textContentType="emailAddress"
              returnKeyType="done"
            />
          </>
        ) : null}

        <BirthDateField
          label={content.birthDateLabel}
          placeholder={content.birthDatePlaceholder}
          value={birthDate}
          onChange={onBirthDateChange}
          defaultDate={defaultBirthDate(today)}
          maximumDate={today}
          error={birthDateError}
        />

        <View className="mt-1">
          <TermsCheckbox
            checked={acceptedTerms}
            onChange={onAcceptedTermsChange}
            text={content.terms}
          />
        </View>
      </View>

      <Button
        label={content.submit}
        size="lg"
        fullWidth
        disabled={!canSubmit}
        onPress={onSubmit}
        style={{ marginTop: 24 }}
      />
    </FitContentSheet>
  );
}
