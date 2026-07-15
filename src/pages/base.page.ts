export default abstract class BasePage {
  async waitForDisplayed(selector: string, timeout = 15000): Promise<void> {
    const el = await $(selector);
    await el.waitForDisplayed({ timeout });
  }

  async click(selector: string): Promise<void> {
    const el = await $(selector);
    await el.waitForClickable();
    await el.click();
  }

  async setValue(selector: string, value: string): Promise<void> {
    const el = await $(selector);
    await el.waitForDisplayed();
    await el.setValue(value);
  }

  async getText(selector: string): Promise<string> {
    const el = await $(selector);
    await el.waitForDisplayed();
    return el.getText();
  }

  async isDisplayed(selector: string): Promise<boolean> {
    const el = await $(selector);
    return el.isDisplayed().catch(() => false);
  }

  platformSelector(androidSelector: string, iosSelector: string): string {
    return driver.isAndroid ? androidSelector : iosSelector;
  }
}
