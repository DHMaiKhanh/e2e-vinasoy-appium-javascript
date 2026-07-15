export async function retry<T>(fn: () => Promise<T>, retries = 3, delayMs = 1000): Promise<T> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      if (attempt < retries) {
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }
    }
  }
  throw lastError;
}

export async function hideKeyboardIfPresent(): Promise<void> {
  const isKeyboardShown = await driver.isKeyboardShown().catch(() => false);
  if (isKeyboardShown) {
    await driver.hideKeyboard();
  }
}

export function randomPhoneNumber(): string {
  const suffix = Math.floor(1000000 + (Date.now() % 9000000)).toString();
  return `09${suffix}`;
}
