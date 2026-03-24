import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { FlightSearchPage } from '../../pages/FlightSearchPage';
import { validUser } from '../../test-data/validUser';

test('Forgot password - valid email', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.openLogin();
  await loginPage.loginWithPasswordBtn.click();
  await loginPage.emailInput.fill(validUser.email);
    await loginPage.forgotPasswordLink.click();
await loginPage.emailInput.fill(validUser.email);
await page.getByRole('button', { name: 'Send Reset Link' }).click();
await expect(page.getByText('Password reset link sent! Please check your email.')).toBeVisible();
});