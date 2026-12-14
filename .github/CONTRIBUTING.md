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
