import { test as base, expect } from '@playwright/test';
import { AdminPage } from '../pages/admin-page.mjs';
import { ClaimsPage } from '../pages/claims-page.mjs';
import { LoginPage } from '../pages/login-page.mjs';
import { testUsers } from '../support/test-users.mjs';

const test = base.extend({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    // Playwright fixture lifecycle callbacks are not React hooks.
    // eslint-disable-next-line react-hooks/rules-of-hooks
    await use(loginPage);
  },

  claimantPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(testUsers.claimant);
    await page.waitForURL('**/claims');
    // eslint-disable-next-line react-hooks/rules-of-hooks
    await use(new ClaimsPage(page));
  },

  adminPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(testUsers.admin);
    await page.waitForURL('**/admin/dashboard');
    // eslint-disable-next-line react-hooks/rules-of-hooks
    await use(new AdminPage(page));
  },
});

export { test, expect };
