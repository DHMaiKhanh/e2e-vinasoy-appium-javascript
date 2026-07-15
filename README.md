# E2E Vinasoy Appium

Enterprise-grade Appium E2E test automation suite for the Vinasoy mobile app (Android & iOS), built with WebdriverIO + TypeScript following the Page Object Model.

## Stack

- **WebdriverIO 8** + TypeScript
- **Appium 2** (UiAutomator2 for Android, XCUITest for iOS)
- **Mocha** test framework
- **Allure** reporting
- GitHub Actions CI (Android emulator + iOS simulator)

## Project structure

```
config/
  wdio.shared.conf.ts       # common runner config (reporters, hooks, timeouts)
  wdio.android.conf.ts      # Android-specific config
  wdio.ios.conf.ts          # iOS-specific config
  capabilities/
    android.capability.ts
    ios.capability.ts
src/
  pages/                    # Page Object Model
    base.page.ts
    login.page.ts
    home.page.ts
  tests/specs/               # test specs (*.spec.ts)
  utils/                     # helpers, logger
  data/                      # static test data (JSON)
apps/                        # place .apk / .app builds here (gitignored)
.github/workflows/           # CI pipeline
```

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in real values (app path, package/bundle id, device info):
   ```bash
   cp .env.example .env
   ```
3. Place your build artifacts in `apps/`:
   - Android: `apps/vinasoy.apk`
   - iOS: `apps/vinasoy.app` (simulator build) or a signed `.ipa` for real devices

4. Make sure Appium drivers are installed:
   ```bash
   npx appium driver install uiautomator2
   npx appium driver install xcuitest
   ```

## Running tests

```bash
# Android
npm run test:android

# iOS
npm run test:ios

# Run only a suite/tag
npm run test:android:suite -- login
```

Appium server starts automatically via `@wdio/appium-service`. To run it manually instead:
```bash
npm run appium:start
```

## Reports

```bash
npm run report:generate
npm run report:open
```

## Adding a new feature/page

1. Create a new Page Object in `src/pages/<feature>.page.ts` extending `BasePage`.
2. Add locators via `platformSelector(androidSelector, iosSelector)` to keep Android/iOS in one place.
3. Add a spec file in `src/tests/specs/<feature>.spec.ts`.
4. Add fixtures to `src/data/testdata.json` if needed.

## Conventions

- One Page Object per screen; no assertions inside page objects — assertions live in specs.
- Locators use `~` (accessibility id) on Android/iOS where possible; fall back to `-ios predicate string` or `-android uiautomator` only when necessary.
- Environment-specific values (device name, app path, package/bundle id) come from `.env`, never hardcoded.
- Failing tests auto-capture a screenshot (see `afterTest` hook in `wdio.shared.conf.ts`).

## CI/CD

`.github/workflows/appium-tests.yml` runs Android tests on an emulator and iOS tests on a simulator in parallel jobs, publishing the Allure report as a build artifact on every run.
