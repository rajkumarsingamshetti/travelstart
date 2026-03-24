import { LoginPage } from "../pages/LoginPage";
import { FlightSearchPage } from "../pages/FlightSearchPage";
import { validUser } from "../test-data/validUser";

export async function login(page) {

  const loginPage = new LoginPage(page);
  const flightPage = new FlightSearchPage(page);

  await loginPage.goto();

  await loginPage.loginWithPassword(
    validUser.email,
    validUser.password
  );

  // ensure home/search form is ready after login
  
  await flightPage.fromInput.waitFor({ state: 'visible' });
}