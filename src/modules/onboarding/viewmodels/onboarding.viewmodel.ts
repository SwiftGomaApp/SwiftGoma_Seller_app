import { useRouter } from "expo-router";
import { useCallback, useState } from "react";

import {
  markOnboardingSeen,
  onboardingLabels,
  onboardingSlides,
  type OnboardingSlide,
} from "../models/onboarding.model";

export interface OnboardingViewState {
  slides: OnboardingSlide[];
  index: number;
  setIndex: (index: number) => void;
  isLast: boolean;
  buttonLabel: string;
  finish: () => void;
}

export function useOnboardingViewModel(): OnboardingViewState {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const isLast = index === onboardingSlides.length - 1;

  const finish = useCallback(() => {
    markOnboardingSeen();
    router.replace("/login");
  }, [router]);

  return {
    slides: onboardingSlides,
    index,
    setIndex,
    isLast,
    buttonLabel: isLast ? onboardingLabels.start : onboardingLabels.next,
    finish,
  };
}
