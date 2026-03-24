import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { validUser } from '../../test-data/validUser';

test('Login with OTP', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.goto();

  // request OTP
  await loginPage.requestOtp(validUser.email);
  // enter OTP
await loginPage.enterOtp('123456');
await page.waitForTimeout(1000);
   await expect(loginPage.otpError).toBeVisible();

});