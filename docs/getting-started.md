# Hướng dẫn bắt đầu (Getting Started)

Checklist các bước cần làm trước khi chạy test E2E Appium cho app Vinasoy.

## 1. Cài môi trường

| Thành phần | Ghi chú |
|---|---|
| Node.js (LTS) | Bắt buộc |
| Java JDK | Appium/UiAutomator2 cần |
| Android SDK + emulator | Nếu test Android (biến `ANDROID_HOME` phải trỏ đúng SDK) |
| Xcode + Simulator | Nếu test iOS — chỉ chạy được trên macOS |
| Appium CLI (tuỳ chọn) | `npm install -g appium` — có thể bỏ qua vì `@wdio/appium-service` tự khởi động Appium |

Cài Appium driver cho từng nền tảng cần dùng:
```bash
appium driver install uiautomator2   # Android
appium driver install xcuitest       # iOS (macOS only)
```

## 2. Cài dependencies

```bash
npm install
```

## 3. Tạo file `.env`

```bash
cp .env.example .env
```

Điền các giá trị theo máy/thiết bị thực tế:

- `APPIUM_HOST` / `APPIUM_PORT`
- `ANDROID_APP_PATH`, `ANDROID_PACKAGE`, `ANDROID_ACTIVITY`, `ANDROID_DEVICE_NAME`, `ANDROID_PLATFORM_VERSION`
- `IOS_APP_PATH`, `IOS_BUNDLE_ID`, `IOS_DEVICE_NAME`, `IOS_PLATFORM_VERSION`, `IOS_UDID`
- `TEST_ENV`, `BASE_API_URL`

## 4. Chuẩn bị file app

Thư mục `apps/` hiện chỉ có `.gitkeep`. Cần đặt đúng file build vào đây:

- Android: `apps/vinasoy.apk`
- iOS: `apps/vinasoy.app`

(đường dẫn phải khớp `ANDROID_APP_PATH` / `IOS_APP_PATH` trong `.env`)

## 5. Khởi động emulator/simulator hoặc thiết bị thật

```bash
# Android — mở qua Android Studio hoặc:
emulator -avd <ten_avd>

# iOS (macOS only)
xcrun simctl boot "iPhone 15"
```

Nếu dùng thiết bị thật, bật USB debugging (Android) hoặc trust device (iOS) và cập nhật `*_DEVICE_NAME` / `IOS_UDID` tương ứng.

## 6. Chạy test

```bash
npm run test:android
# hoặc
npm run test:ios

# chạy riêng 1 suite:
npm run test:android:suite -- <ten_suite>
```

## 7. Xem báo cáo Allure

```bash
npm run report:generate
npm run report:open
```

## 8. Dọn dẹp (khi cần)

```bash
npm run clean   # xoá allure-results, allure-report, reports, logs
```

## Tham khảo thêm

- Luồng thực thi chi tiết: [test-flow.md](test-flow.md)
- CI pipeline: `.github/workflows/appium-tests.yml` (lưu ý CI không tự build app, cần file `.apk`/`.app` có sẵn tại đường dẫn cấu hình)
