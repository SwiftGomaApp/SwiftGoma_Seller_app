import { useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  Text,
  View,
  type LayoutChangeEvent,
} from "react-native";

import { ButtonRow } from "./button-row";
import type { DialogFrameProps } from "./dialog.types";

const isIos = Platform.OS === "ios";

function ignoreClose() {}

export function DialogCard({
  visible,
  title,
  message,
  buttons,
  onRequestClose,
  onShow,
  children,
  dismissible = true,
}: DialogFrameProps) {
  const close = dismissible ? onRequestClose : undefined;
  const [cardHeight, setCardHeight] = useState(0);
  const onCardLayout = (event: LayoutChangeEvent) =>
    setCardHeight(event.nativeEvent.layout.height);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={close ?? ignoreClose}
      onShow={onShow}
    >
      <Pressable
        accessibilityRole="none"
        className="flex-1 items-center justify-center bg-black/50 px-[32px]"
        onPress={close}
      >
        <KeyboardAvoidingView
          behavior={isIos ? "padding" : undefined}
          keyboardVerticalOffset={isIos ? cardHeight / 2 : 0}
        >
          <Pressable onPress={(event) => event.stopPropagation()}>
            <View
              onLayout={onCardLayout}
              className={`overflow-hidden bg-card ${
                isIos ? "w-[270px] rounded-[14px]" : "w-[300px] rounded-[28px]"
              }`}
            >
              <View
                className={
                  isIos
                    ? "items-center gap-[4px] px-[16px] pb-[16px] pt-[20px]"
                    : "gap-[8px] px-[24px] pb-[8px] pt-[24px]"
                }
              >
                <Text
                  className={`font-sans-semibold text-foreground ${
                    isIos ? "text-center text-[17px]" : "text-[20px]"
                  }`}
                >
                  {title}
                </Text>
                {message ? (
                  <Text
                    className={`font-sans text-muted-foreground ${
                      isIos ? "text-center text-[13px]" : "text-[14px]"
                    }`}
                  >
                    {message}
                  </Text>
                ) : null}
                {children}
              </View>

              <ButtonRow buttons={buttons} />
            </View>
          </Pressable>
        </KeyboardAvoidingView>
      </Pressable>
    </Modal>
  );
}
