import { useState } from "react";

import { homeContent, type HomeViewState } from "../models/home.model";

export function useHomeViewModel(): HomeViewState & {
  isSheetOpen: boolean;
  setSheetOpen: (open: boolean) => void;
} {
  const [isSheetOpen, setSheetOpen] = useState(false);

  return { ...homeContent, isSheetOpen, setSheetOpen };
}
