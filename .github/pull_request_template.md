## Summary

<!-- What does this PR do, and why? -->

## Type of change

- [ ] Feature
- [ ] Bug fix
- [ ] Refactor (no behaviour change)
- [ ] UI / styling
- [ ] Chore / config / CI
- [ ] Documentation

## Related

<!-- Issue (Closes #...) and/or spec section from README.md -->

## Changes

-
-

## Screenshots / recording

<!-- Before / after, light and dark mode if the UI changed -->

| Before | After |
| ------ | ----- |
|        |       |

## App structure checklist

- [ ] Only route files (screens and `_layout.tsx`) are in `src/app/`
- [ ] Navigation uses Expo Router (`Link`, `router`, `useLocalSearchParams`)
- [ ] Colours come from the theme (NativeWind classes or `useThemeColors()`), nothing hard-coded
- [ ] New packages were added with `npx expo install`
- [ ] No `ios/` or `android/` folders committed; native config is in `app.json` / config plugins
- [ ] Needs a new development build (native module added or changed)

## Security checklist

- [ ] No secrets, keys or `.env` values committed
- [ ] Tokens are stored with `expo-secure-store`, never in AsyncStorage
- [ ] Prices, amounts and totals come from the server, never computed or trusted on the device
- [ ] Sensitive data (ID documents, selfies) is not logged or cached longer than needed (if relevant)

## How to test

1.
2.

## Checklist

- [ ] `npm run lint` passes
- [ ] `npm run typecheck` passes
- [ ] Tested on Android
- [ ] Tested on iOS (or not needed)
- [ ] Works in light and dark mode
- [ ] CI is green
- [ ] Target branch is `dev` (only release PRs go to `main`)
- [ ] User-facing messages are in French
