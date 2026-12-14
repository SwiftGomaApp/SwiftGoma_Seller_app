import * as Application from "expo-application";
import Constants, { ExecutionEnvironment } from "expo-constants";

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

export function getAppFooterLabel(year = new Date().getFullYear()): string {
  return `Version ${getAppVersion()} · © ${year} SwiftGoma`;
}
