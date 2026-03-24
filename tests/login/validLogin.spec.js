import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { FlightSearchPage } from '../../pages/FlightSearchPage';
import { validUser } from '../../test-data/validUser';

test('Valid login', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.goto();

  await loginPage.loginWithPassword(
    validUser.email,
    validUser.password
  );

  // confirm login success
    await expect(loginPage.userGreeting).toBeVisible();

  // then verify flight search form
  const flightPage = new FlightSearchPage(page);
  //await expect(flightPage.fromInput).toBeVisible();

});