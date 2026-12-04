import { test, expect } from '../fixtures/app-fixtures.mjs';
import { testUsers } from '../support/test-users.mjs';

test.describe('Claims application smoke journeys', () => {
  test('login page rejects invalid credentials', async ({ loginPage }) => {
    await loginPage.login(testUsers.invalid);

    await expect(loginPage.alert).toContainText('Invalid email or password');
  });

  test('claimant can log in and open the claim submission form', async ({ claimantPage, page }) => {
    await expect(claimantPage.heading).toBeVisible();
    await claimantPage.openNewClaimForm();

    await expect(page).toHaveURL(/\/claims\/new/);
    await expect(claimantPage.newClaimHeading).toBeVisible();
  });

  test('admin can log in and open claims administration', async ({ adminPage, page }) => {
    await expect(adminPage.dashboardHeading).toBeVisible();
    await adminPage.openClaimsManagement();

    await expect(page).toHaveURL(/\/admin\/claims/);
    await expect(adminPage.claimsHeading).toBeVisible();
  });
});
