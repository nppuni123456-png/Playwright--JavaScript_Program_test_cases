import { test, expect } from '@playwright/test';

test('loginpage test', async ({ page }) => {
  const resp = await page.goto('https://www.logindemo.com', {
    waitUntil: 'domcontentloaded',
    timeout: 45000,
  });

  expect(resp).not.toBeNull();
  expect(resp?.ok()).toBeTruthy();

  const email = page.getByPlaceholder('Enter Email/Phone number');
  const password = page.getByPlaceholder('Enter Password');

  await email.waitFor({ state: 'visible', timeout: 15000 });
  await email.fill('your_email@example.com');

  await password.fill('your_password');

  const loginBtn = page.getByRole('button', { name: /Login/i });

  await expect(loginBtn).toBeVisible();
  await expect(loginBtn).toBeEnabled();

  await Promise.all([
    page.waitForLoadState('networkidle'),
    loginBtn.click(),
  ]);

  await expect(
    page.getByRole('button', { name: 'Logout' })
  ).toBeVisible({ timeout: 15000 });
});



