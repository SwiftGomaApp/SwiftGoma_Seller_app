# Contributing to SwiftGoma Seller

## Branches

- `main`: production. Every push starts a production EAS build (once enabled).
- `dev`: integration branch. All feature work merges here first.
- Work branches come from `dev`: `feat/<name>`, `fix/<name>`, `chore/<name>`.

Flow: `feat/x` → PR to `dev` → CI green + review → merge → release PR `dev` → `main` → production build.

## Commits

Use Conventional Commits:

- `feat: add product creation screen`
- `fix: keep stock field from going below zero`
- `chore: update dependencies`
- `docs: update README`
- `refactor: move order list into its own feature`

## Code

- TypeScript, Expo SDK 58, React Native, Expo Router. See `AGENTS.md`.
- Routes live in `src/app/` only (every file there is a screen). Components, hooks and utilities live outside `src/app/`.
- Styling with NativeWind classes and the theme tokens; no hard-coded colours.
- User-facing messages in French.
- Never edit or commit `ios/` or `android/`: configure native behaviour in `app.json` and config plugins.
- Add packages with `npx expo install <package>`, never `npm install <package>`, so versions match the SDK.
- Never commit `.env` or secrets.

## Local setup

    npm install
    npx expo start

Before opening a PR:

    npm run lint
    npm run typecheck
    npx expo-doctor

## Versions

The app has two numbers:

- **Version** (`expo.version` in `app.json`, e.g. `1.2.0`): what users see in
  the stores and on the sign-up screen. Follow semantic versioning and change it
  by hand in the PR that prepares a store release:
  - patch (`1.2.1`): fixes only
  - minor (`1.3.0`): new features
  - major (`2.0.0`): big redesigns or breaking changes
- **Build number** (iOS `buildNumber`, Android `versionCode`): stored on EAS
  (`appVersionSource: "remote"` in `eas.json`) and raised automatically on every
  production build (`autoIncrement`). Never set it in `app.json`.

First time only, to start EAS at the numbers already in the stores:

    npx eas-cli@latest build:version:set

## Password autofill

The app shares saved logins with the seller website (`seller.swiftgoma.com`),
so iCloud Keychain and Google Password Manager fill and save the same
password in both. The app side is set up by `plugins/with-credential-links.js`
(domain set in `app.json`). The website must serve two files over HTTPS,
without redirects:

`https://seller.swiftgoma.com/.well-known/apple-app-site-association`
(served as `application/json`, no file extension):

    {
      "webcredentials": {
        "apps": ["<APPLE_TEAM_ID>.<IOS_BUNDLE_ID>"]
      }
    }

`https://seller.swiftgoma.com/.well-known/assetlinks.json`:

    [
      {
        "relation": ["delegate_permission/common.get_login_creds"],
        "target": {
          "namespace": "android_app",
          "package_name": "<ANDROID_PACKAGE>",
          "sha256_cert_fingerprints": ["<SHA256_OF_SIGNING_CERT>"]
        }
      }
    ]

Fill in the values once `ios.bundleIdentifier` and `android.package` are set
in `app.json`. The Apple Team ID is on developer.apple.com; the Android
SHA-256 is shown by `npx eas-cli@latest credentials` (use the Play App
Signing key once the app is on Google Play).
