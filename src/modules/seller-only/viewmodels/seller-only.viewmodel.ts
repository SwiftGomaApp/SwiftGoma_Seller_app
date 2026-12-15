import { useRouter } from "expo-router";
import { useCallback } from "react";

import { sellerOnlyContent } from "../models/seller-only.model";

export function useSellerOnlyViewModel() {
  const router = useRouter();

  const createAccount = useCallback(
    () => router.replace("/register"),
    [router],
  );
  const useAnotherAccount = useCallback(
    () => router.replace("/login"),
    [router],
  );

  return { content: sellerOnlyContent, createAccount, useAnotherAccount };
}
