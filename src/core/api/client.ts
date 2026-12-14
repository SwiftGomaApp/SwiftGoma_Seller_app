import { createExpoClient } from "@swiftgomaapp/client/expo";
import Constants, { ExecutionEnvironment } from "expo-constants";

const baseUrl = process.env.EXPO_PUBLIC_API_URL;
if (!baseUrl) {
  throw new Error("EXPO_PUBLIC_API_URL is missing: add it to .env.local");
}

const isExpoGo =
  Constants.executionEnvironment === ExecutionEnvironment.StoreClient;

export const client = createExpoClient({
  baseUrl,
  app: "seller",
  appVersion: isExpoGo ? Constants.expoConfig?.version : undefined,
});
