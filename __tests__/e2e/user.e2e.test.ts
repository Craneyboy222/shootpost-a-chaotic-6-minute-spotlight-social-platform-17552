import { test, expect } from '@playwright/test';

const userId = '123';

test.describe('User Profile Tests', () => {
  test('should display user profile information', async ({ page }) => {
    await page.goto(`/users/${userId}`);
    await expect(page.locator('h1')).toHaveText('testuser');
  });

  test('should allow profile vandalism', async ({ page }) => {
    await page.goto(`/users/${userId}`);
    await page.click('button#vandalize');
    await page.fill('textarea[name="vandalismContent"]', 'Cool Art');
    await page.click('button[type="submit"]');
    await expect(page.locator('.vandalism-message')).toHaveText('Profile vandalized successfully');
  });

  test('should display user friends list', async ({ page }) => {
    await page.goto(`/users/${userId}/friends`);
    await expect(page.locator('.friend-list')).toHaveCount(3);
  });
});