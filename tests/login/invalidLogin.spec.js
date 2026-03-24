import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { invalidUser } from '../../test-data/invalidUser';

test('Invalid login', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.goto();

  await loginPage.loginWithPassword(
    invalidUser.email,
    invalidUser.password
  );

  // login should fail; greeting should not appear
   await expect(loginPage.passwordError).toBeVisible();;
  // ensure login modal is still open by checking login button is visible
  await expect(loginPage.loginButton).toBeVisible();

});