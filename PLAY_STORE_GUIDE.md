# BrainSpark: Google Play Store Upload Guide

## 1. Cloud Build (.apk & .aab) via GitHub Actions (No 5GB Local Install!)
1. Create a free GitHub repository and push `d:\xampp\htdocs\brainspark-game` to `main`.
2. Open the **Actions** tab on GitHub → **Build Android APK & AAB** will run automatically.
3. Once finished, download **brainspark-android-builds** zip:
   - `app-debug.apk`: Install directly on any Android phone to test.
   - `app-release.aab`: Upload to Google Play Console.

## 2. Optional: Auto-Sign Your Release `.aab`
Google Play Console requires a signed `.aab` (or Play App Signing). To sign automatically in GitHub Actions, add these 4 **Repository Secrets** in GitHub (`Settings → Secrets and variables → Actions`):
- `KEYSTORE_BASE64`: Base64 of your `.jks` / `.keystore` file
- `KEYSTORE_PASSWORD`: Your keystore password
- `KEY_ALIAS`: Your key alias
- `KEY_PASSWORD`: Your key password

## 3. Play Store Listing Checklist (Kids + Family Friendly)
- **App Name**: BrainSpark: Logic & Gyan
- **Package ID**: `com.brainspark.logicgyan`
- **Category**: Educational / Puzzle
- **Target Audience**: Ages 6–12 & Everyone (Family-friendly)
- **Privacy Policy**: App collects zero personal data, runs 100% offline, and shows no ads.
