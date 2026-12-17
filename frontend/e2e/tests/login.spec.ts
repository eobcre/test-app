import { test, expect } from '@playwright/test';

test('Login functionality test', async ({ page }) => {
  // navigate to login page
  await page.goto('http://localhost:4200/login');

  // email
  await page.fill('input[name="email"]', 'emmy@test.com');
  // password
  await page.fill('input[name="password"]', 'Test4567');
  // submit
  await page.click('button[type="submit"]');

  await expect(page).toHaveURL('http://localhost:4200/home');
});
