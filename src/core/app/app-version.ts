import * as Application from "expo-application";
import Constants, { ExecutionEnvironment } from "expo-constants";

/**
 * "1.2.0 (34)": the store version and the build number.
 * In Expo Go the native values belong to Expo Go, so app.json's version is used.
 */
export function getAppVersion(): string {
  const isExpoGo =
    Constants.executionEnvironment === ExecutionEnvironment.StoreClient;
  const version =
    (isExpoGo ? null : Application.nativeApplicationVersion) ??
    Constants.expoConfig?.version ??
    "";
  const build = isExpoGo ? null : Application.nativeBuildVersion;
  return build ? `${version} (${build})` : version;
}

/** "Version 1.0.0 (12) · © 2026 SwiftGoma" */
export function getAppFooterLabel(year = new Date().getFullYear()): string {
  return `Version ${getAppVersion()} · © ${year} SwiftGoma`;
}
