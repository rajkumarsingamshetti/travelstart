import { test, expect } from '@playwright/test';


test('create account', async ({ page }) => {

  await page.goto('https://www.travelstart.co.za/');

  // open account modal
  await page.locator('a:has-text("My Account")').click();

  // switch to signup tab
  await page.getByRole('tab', { name: 'Signup' }).click();

  // wait for form
await page.getByRole('textbox', { name: 'First Name' }).waitFor();
await page.getByRole('textbox', { name: 'First Name' }).fill("bhavana");
await page.getByRole('textbox', { name: 'Surname' }).fill("puli");
await page.getByRole('textbox', { name: 'Email', exact: true }).fill("bhavanapuli00@gmail.com");
await page.getByRole('textbox', { name: 'Password' }).fill("Nani@0608");
  // show password
  await page.locator('.showEye').first().click();

  // accept terms
  await page.getByRole('checkbox').check();

  // submit
  await page.getByRole('button', { name: 'Sign up' }).click();
    // ✅ Verify OTP sent message
await expect(page.getByText('We have sent an OTP on Email ID')).toBeVisible();;
});