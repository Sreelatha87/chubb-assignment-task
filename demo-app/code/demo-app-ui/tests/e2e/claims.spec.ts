import { test, expect } from '@playwright/test';

test.describe('Claims application smoke journeys', () => {
  test('login page rejects invalid claimant credentials', async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('Email').fill('missing@example.com');
    await page.getByLabel(/password/i).fill('WrongPassword123!');
    await page.getByRole('button', { name: 'Log In' }).click();

    await expect(page.getByRole('alert')).toContainText(/invalid|network/i);
  });

  test('claimant can log in and open the claim submission form', async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('Email').fill('claimant@demo.com');
    await page.getByLabel(/password/i).fill('Claimant123!');
    await page.getByRole('button', { name: 'Log In' }).click();

    await expect(page).toHaveURL(/\/claims/);
    await page.getByRole('link', { name: /submit new claim|new claim/i }).click();
    await expect(page).toHaveURL(/\/claims\/new/);
    await expect(page.getByRole('heading', { name: 'Submit New Claim' })).toBeVisible();
  });

  test('admin can log in and open dashboard and claims administration', async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('Email').fill('admin@demo.com');
    await page.getByLabel(/password/i).fill('Admin123!');
    await page.getByRole('button', { name: 'Log In' }).click();

    await expect(page).toHaveURL(/\/admin\/dashboard/);
    await page.goto('/admin/claims');
    await expect(page).toHaveURL(/\/admin\/claims/);
  });
});
