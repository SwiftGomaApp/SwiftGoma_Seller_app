import * as Application from "expo-application";
import { isRunningInExpoGo } from "expo";
import Constants from "expo-constants";

export function getAppVersion(): string {
  const isExpoGo = isRunningInExpoGo();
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
