import { test } from '@playwright/test';
import { login } from '../../utils/loginHelper';
import { FlightSearchPage } from '../../pages/FlightSearchPage';
import { domesticCities, getRandomRoute } from '../../utils/flightData';
import { getRandomDates } from '../../utils/dates';

test('Search domestic flight', async ({ page }) => {

  await login(page);

  //const flightPage = new FlightSearchPage(page);

  const route = getRandomRoute(domesticCities);
  const { departDate, returnDate } = getRandomDates();

  console.log(`From: ${route.from} → ${route.to}`);
  console.log(`Depart: ${departDate}, Return: ${returnDate}`);

  await flightPage.searchFlight(
    route.from,
    route.to,
    departDate,
    returnDate
  );

  ///await page.pause();
});