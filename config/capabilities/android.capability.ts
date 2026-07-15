import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

export const androidCapability = {
  platformName: 'Android',
  'appium:automationName': 'UiAutomator2',
  'appium:deviceName': process.env.ANDROID_DEVICE_NAME || 'Android Emulator',
  'appium:platformVersion': process.env.ANDROID_PLATFORM_VERSION || '13',
  'appium:app': path.resolve(process.cwd(), process.env.ANDROID_APP_PATH || './apps/vinasoy.apk'),
  'appium:appPackage': process.env.ANDROID_PACKAGE || 'com.vinasoy.app',
  'appium:appActivity': process.env.ANDROID_ACTIVITY || 'com.vinasoy.app.MainActivity',
  'appium:autoGrantPermissions': true,
  'appium:noReset': false,
  'appium:newCommandTimeout': 240,
};
