# Luồng thực thi E2E Test - Vinasoy Appium

Tài liệu mô tả luồng chạy test tự động hoá từ lúc gọi lệnh đến khi ra báo cáo kết quả.

## 1. Cấu trúc thư mục

```
e2e_vinasoy_appium/
├── .github/workflows/appium-tests.yml   # CI pipeline (Android + iOS)
├── .env.example                         # Template biến môi trường (host/port Appium, đường dẫn app, package/bundle id)
├── apps/                                # Chứa file build app (vinasoy.apk / vinasoy.app) - hiện chỉ có .gitkeep
├── reports/                             # Output test (screenshot, log) - hiện chỉ có .gitkeep
├── config/
│   ├── wdio.shared.conf.ts              # Config WebdriverIO/Mocha dùng chung
│   ├── wdio.android.conf.ts             # Config cho Android (kế thừa shared + capability)
│   ├── wdio.ios.conf.ts                 # Config cho iOS (kế thừa shared + capability)
│   └── capabilities/
│       ├── android.capability.ts        # Capability UiAutomator2
│       └── ios.capability.ts            # Capability XCUITest
└── src/
    ├── data/testdata.json               # Dữ liệu test mẫu (validUser, invalidUser)
    ├── pages/
    │   ├── base.page.ts                 # BasePage: các hành động WDIO dùng chung
    │   ├── login.page.ts                # LoginPage (kế thừa BasePage)
    │   └── home.page.ts                 # HomePage (kế thừa BasePage)
    ├── tests/specs/
    │   ├── login.spec.ts                # Test luồng đăng nhập
    │   └── home.spec.ts                 # Test màn hình Home (sau đăng nhập)
    └── utils/
        ├── helpers.ts                   # retry(), hideKeyboardIfPresent(), randomPhoneNumber()
        └── logger.ts                    # Logger console đơn giản
```

## 2. Sơ đồ luồng thực thi

```mermaid
flowchart TD
    A["npm run test:android / test:ios"] --> B["wdio run config/wdio.[platform].conf.ts"]
    B --> C["Merge wdio.shared.conf.ts + capability (android/ios)"]
    C --> D["Appium service khởi động/quản lý Appium server"]
    D --> E["Hook before: đăng ký ts-node compile TS on-the-fly"]
    E --> F["Mocha load specs theo glob src/tests/specs/**/*.spec.ts"]
    F --> G["login.spec.ts chạy trước"]
    G --> H["home.spec.ts chạy sau"]
    H --> I["Spec gọi Page Object (loginPage, homePage)"]
    I --> J["Page Object gọi BasePage (click, setValue, waitForDisplayed...)"]
    J --> K["Selector resolve theo platform qua platformSelector()"]
    K --> L["WDIO driver thực thi hành động trên thiết bị/emulator qua Appium"]
    L --> M{Assertion pass?}
    M -- Fail --> N["Hook afterTest: chụp screenshot"]
    M -- Pass --> O["Ghi step vào Allure reporter"]
    N --> O
    O --> P["npm run report:generate: Allure build report"]
    P --> Q["CI upload allure-report artifact / dev xem qua report:open"]
```

## 3. Chi tiết từng bước

### 3.1. Điểm khởi chạy (Entry point)
- `package.json` định nghĩa script `test:android` / `test:ios` gọi WebdriverIO CLI:
  `wdio run ./config/wdio.android.conf.ts` (hoặc `wdio.ios.conf.ts`).
- Có thể chạy kèm `--suite` để chạy riêng 1 nhóm test.
- `appium:start` dùng để khởi động Appium server thủ công (CI chạy song song với lệnh test bằng `&`).

### 3.2. Cấu hình (Config)
- `config/wdio.android.conf.ts` và `wdio.ios.conf.ts` chỉ spread `sharedConfig` từ `wdio.shared.conf.ts` rồi gắn thêm mảng `capabilities` riêng theo nền tảng.
- `wdio.shared.conf.ts` khai báo:
  - `runner: 'local'`
  - Appium host/port lấy từ biến môi trường
  - `specs: ['../src/tests/specs/**/*.spec.ts']`
  - Framework Mocha/BDD, timeout 120s
  - `services: ['appium']` (qua `@wdio/appium-service`, tự quản lý process Appium)
  - Reporters: `spec` + `allure` (xuất ra `allure-results`)
  - `autoCompileOpts` dùng `ts-node` để biên dịch TypeScript on-the-fly
  - Hook `before`: đăng ký `ts-node`
  - Hook `afterTest`: chụp screenshot khi test fail
- `config/capabilities/android.capability.ts` và `ios.capability.ts` đọc `.env` (qua `dotenv`) để lấy device name, platform version, đường dẫn app (mặc định `./apps/vinasoy.apk` / `./apps/vinasoy.app`), package/bundle id, activity...
  - Android dùng driver `UiAutomator2`
  - iOS dùng driver `XCUITest`

### 3.3. Page Object Model
- `src/pages/base.page.ts`: lớp trừu tượng `BasePage` cung cấp các hành động dùng chung: `waitForDisplayed`, `click`, `setValue`, `getText`, `isDisplayed`.
  - Hàm quan trọng: `platformSelector(androidSelector, iosSelector)` → trả về selector phù hợp dựa vào `driver.isAndroid`.
- `src/pages/login.page.ts`: `LoginPage extends BasePage`, export dạng singleton.
  - Selector (getter, resolve qua `platformSelector`): `phoneInput`, `passwordInput`, `loginButton`, `errorMessage`.
  - Method: `login(phone, password)`, `getErrorMessage()`.
- `src/pages/home.page.ts`: `HomePage extends BasePage`, export dạng singleton.
  - Selector: `bannerCarousel`, `productListItem`, `cartIcon`.
  - Method: `isLoaded()`, `openCart()`.
- Không có file locator riêng — selector được khai báo trực tiếp trong từng Page Object.

### 3.4. Test Specs
- `src/tests/specs/login.spec.ts` (`describe('Vinasoy App - Login')`):
  1. Đăng nhập với `validUser` → assert `homePage.isLoaded()` = true.
  2. Đăng nhập với `invalidUser` → assert `loginPage.getErrorMessage()` chứa `"Sai thông tin đăng nhập"`.
- `src/tests/specs/home.spec.ts` (`describe('Vinasoy App - Home')`):
  - Hook `before()`: đăng nhập 1 lần bằng `validUser`.
  1. Assert `homePage.productListItem` hiển thị.
  2. Gọi `homePage.openCart()` → assert phần tử `~cart_screen_title` hiển thị (selector viết trực tiếp trong spec, chưa đưa vào Page Object).

### 3.5. Utils / hỗ trợ
- `src/utils/helpers.ts`:
  - `retry(fn, retries=3, delayMs=1000)`: wrapper thử lại hành động bất đồng bộ.
  - `hideKeyboardIfPresent()`: ẩn bàn phím nếu đang hiện.
  - `randomPhoneNumber()`: sinh số điện thoại giả (hiện chưa được spec nào dùng).
- `src/utils/logger.ts`: logger console có timestamp (`info/warn/error/debug`), dùng để log step trong spec.
- `src/data/testdata.json`: dữ liệu test tĩnh (`validUser`, `invalidUser`).

### 3.6. Báo cáo (Report)
- Khi có test fail, hook `afterTest` tự chụp screenshot.
- Allure reporter ghi step/kết quả vào `allure-results`.
- `npm run report:generate`: build HTML report từ `allure-results` ra `allure-report/`.
- `npm run report:open`: mở report vừa build.
- `npm run clean`: xoá `allure-results`, `allure-report`, `reports`, `logs`.

## 4. CI/CD (`.github/workflows/appium-tests.yml`)
- Trigger: `workflow_dispatch`, push/PR vào `main`/`develop`.
- 2 job chạy song song trên `macos-latest`:
  - **android-tests**: checkout → setup Node 20 → `npm ci` → enable KVM → khởi động emulator (`reactivecircus/android-emulator-runner`, API 33, x86_64, pixel_6) → chạy `npm run appium:start & sleep 5 && npm run test:android` → generate report → upload artifact `allure-report-android`.
  - **ios-tests**: checkout → setup Node 20 → `npm ci` → boot simulator iPhone 15 (`xcrun simctl boot`) → khởi động Appium + `npm run test:ios` → generate/upload artifact `allure-report-ios`.
- **Lưu ý**: CI không có bước build app — mặc định file `.apk`/`.app` đã tồn tại tại đường dẫn `ANDROID_APP_PATH`/`IOS_APP_PATH`, trong khi thư mục `apps/` trong repo hiện chỉ có `.gitkeep`. Cần bổ sung bước build hoặc tải app trước khi chạy CI thực tế.
