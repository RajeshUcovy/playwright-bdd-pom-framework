import { Given, When, Then } from '@cucumber/cucumber';
import { chromium } from '@playwright/test';
import type { Browser, Page } from '@playwright/test';
import { LoginPage } from '../pages/loginpage.ts';
import { DashboardPage } from '../pages/dashboardpage.ts';
import { TestData } from '../utils/tetsdata.ts';

let browser: Browser | null = null;
let page: Page | null = null;

Given('User navigates to login page', async () => {

  browser = await chromium.launch();

  page = await browser.newPage();

  const loginPage = new LoginPage(page!);

  await loginPage.navigate();
});

When('User enters valid credentials', async () => {

  const loginPage = new LoginPage(page!);

  await loginPage.login(
    TestData.username,
    TestData.password
  );
});

Then('User should be logged in successfully', async () => {

  const dashboardPage =
    new DashboardPage(page!);

  await dashboardPage.verifyDashboardLoaded();

  await browser!.close();
});