import type { Options } from '@wdio/types';
import { sharedConfig } from './wdio.shared.conf';
import { iosCapability } from './capabilities/ios.capability';

export const config: Options.Testrunner = {
  ...sharedConfig,
  capabilities: [iosCapability],
};
