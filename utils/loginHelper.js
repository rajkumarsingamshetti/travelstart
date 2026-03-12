import { LoginPage } from '../pages/LoginPage';
import { validUser } from '../test-data/validUser';

export async function login(page) {

  const loginPage = new LoginPage(page);

  await loginPage.goto();

  await loginPage.loginWithPassword(
    validUser.email,
    validUser.password
  );

  await loginPage.userGreeting.waitFor();

}