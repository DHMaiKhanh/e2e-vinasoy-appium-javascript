import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

export const iosCapability = {
  platformName: 'iOS',
  'appium:automationName': 'XCUITest',
  'appium:deviceName': process.env.IOS_DEVICE_NAME || 'iPhone 15',
  'appium:platformVersion': process.env.IOS_PLATFORM_VERSION || '17.5',
  'appium:app': path.resolve(process.cwd(), process.env.IOS_APP_PATH || './apps/vinasoy.app'),
  'appium:bundleId': process.env.IOS_BUNDLE_ID || 'com.vinasoy.app',
  'appium:udid': process.env.IOS_UDID || undefined,
  'appium:autoAcceptAlerts': true,
  'appium:noReset': false,
  'appium:newCommandTimeout': 240,
};
