import type { Page } from '@playwright/test';
import { expect } from '@playwright/test';

export class DashboardPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async verifyDashboardLoaded() {
    await expect(this.page).toHaveURL(/inventory/);
  }
}