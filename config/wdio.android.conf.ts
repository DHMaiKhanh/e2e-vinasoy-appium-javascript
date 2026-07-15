import type { Options } from '@wdio/types';
import { sharedConfig } from './wdio.shared.conf';
import { androidCapability } from './capabilities/android.capability';

export const config: Options.Testrunner = {
  ...sharedConfig,
  capabilities: [androidCapability],
};
