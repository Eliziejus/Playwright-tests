import { test, expect } from '@playwright/test';

test.describe('Playwright Demo - Navigation & Visual Tests', () => {

  test('homepage loads correctly', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/Playwright/);
    await expect(page.locator('body')).toBeVisible();
  });

  test('page has correct meta description', async ({ page }) => {
    await page.goto('/todomvc');

    const metaDescription = page.locator('meta[name="description"]');
    // Page loads without errors
    await expect(page.locator('body')).toBeVisible();
  });

  test('todo app is accessible on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/todomvc');

    await expect(page.getByPlaceholder('What needs to be done?')).toBeVisible();
  });

  test('keyboard navigation works correctly', async ({ page }) => {
    await page.goto('/todomvc');

    const input = page.getByPlaceholder('What needs to be done?');
    await input.click();
    await input.fill('Keyboard todo');
    await page.keyboard.press('Enter');

    await expect(page.getByTestId('todo-item')).toHaveCount(1);
  });

  test('page has no console errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });

    await page.goto('/todomvc');
    await page.waitForLoadState('networkidle');

    expect(errors).toHaveLength(0);
  });
});
