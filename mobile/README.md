# GrModPro Mobile

A separate Expo / React Native application for iOS and Android. The static website remains in the repository root and continues to deploy through GitHub Pages.

## Start locally

From this directory:

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go on a supported phone, or use the iOS / Android simulator from a development computer.

## Current starter scope

- Premium minimal interface with a light background, black typography, and restrained red accent
- Expo Router navigation
- Home screen and a native discovery placeholder
- Website remains separate and opens through the device browser

## Next development steps

1. Connect the native catalog screen to the same public catalog data used by the website.
2. Add native project detail screens and safe file-download handling.
3. Add app icons, splash artwork, and platform-specific polish.
4. Configure EAS Build and store signing when the owner is ready to create installable builds.

No iOS IPA, Android APK, App Store listing, or Play Store release is produced by this starter commit. Those require Expo/EAS credentials and platform signing.
