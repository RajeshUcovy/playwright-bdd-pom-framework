import type { Page } from '@playwright/test';

export class BrowserUtils {

  static async waitForPageLoad(page: Page) {
    await page.waitForLoadState('networkidle');
  }

  static async click(page: Page, locator: string) {
    await page.locator(locator).click();
  }

  static async enterText(
    page: Page,
    locator: string,
    value: string
  ) {
    await page.locator(locator).fill(value);
  }
}