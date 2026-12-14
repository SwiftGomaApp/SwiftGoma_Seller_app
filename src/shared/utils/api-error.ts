import { isApiError } from "@swiftgomaapp/client";

const FALLBACK_MESSAGE = "Une erreur est survenue. Réessayez.";

export function getErrorMessage(error: unknown): string {
  return isApiError(error) && error.message ? error.message : FALLBACK_MESSAGE;
}
