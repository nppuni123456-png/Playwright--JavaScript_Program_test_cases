import { test, expect } from '@playwright/test';

test('Register user', async ({ page }) => {
  await page.goto('https://www.hugedomains.com/domain_profile.cfm?d=logindemo.com');

  await page.locator('#header')
    .getByRole('link', { name: 'Register' })
    .click();

  await expect(
    page.getByRole('textbox', { name: 'Domain:' })
  ).toBeVisible();

  await page.getByRole('textbox', { name: 'Domain:' })
    .fill('logindemo.com');

  await page.getByRole('textbox', { name: 'Name:' })
    .fill('Punith');

  await page.getByRole('textbox', { name: 'Emailid:' })
    .fill('nppuni123@gmail.com');

  await page.getByRole('textbox', { name: 'Address:' })
    .fill('Bangalore');

  await page.getByRole('textbox', { name: 'Mobile Number:' })
    .fill('7676078863');

  await page.getByRole('textbox', { name: 'Pincode:' })
    .fill('560063');

  await page.getByRole('button', { name: 'Submit' })
    .click();

  await page.waitForLoadState('networkidle');

  await page.getByRole('button', { name: 'Reset' })
    .click();
});
