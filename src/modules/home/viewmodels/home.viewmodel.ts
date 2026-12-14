import { useState } from "react";

import { homeContent, type HomeViewState } from "../models/home.model";

export function useHomeViewModel(): HomeViewState & {
  isSheetOpen: boolean;
  setSheetOpen: (open: boolean) => void;
  isDialogOpen: boolean;
  setDialogOpen: (open: boolean) => void;
  isOtpOpen: boolean;
  setOtpOpen: (open: boolean) => void;
} {
  const [isSheetOpen, setSheetOpen] = useState(false);
  const [isDialogOpen, setDialogOpen] = useState(false);
  const [isOtpOpen, setOtpOpen] = useState(false);

  return {
    ...homeContent,
    isSheetOpen,
    setSheetOpen,
    isDialogOpen,
    setDialogOpen,
    isOtpOpen,
    setOtpOpen,
  };
}
