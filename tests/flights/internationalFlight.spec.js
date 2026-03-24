import { test } from '@playwright/test';
import { login } from '../../utils/loginHelper';
import { FlightSearchPage } from '../../pages/FlightSearchPage';
import { internationalCities, getRandomRoute } from '../../utils/flightData';

const fromdate = '20-04-2026';
const todate = '20-05-2026';
test('Search international flight', async ({ page }) => {

  await login(page);

  const flightPage = new FlightSearchPage(page);

  const route = getRandomRoute(internationalCities);

  await flightPage.searchFlight(route.from, route.to);
  await flightPage.departDateInput.fill(fromdate);
  await flightPage.returnDateInput.fill(todate);
  await flightPage.searchButton.click();
  //await page.pause();

});
