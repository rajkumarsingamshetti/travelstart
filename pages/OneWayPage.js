export class OneWayPage {
  constructor(page) {
    this.page = page;

    // Locators
   this.oneWayRadio = page.locator('label:has-text("One-way")');
    this.fromInput = page.locator('#dept_city0');
    this.toInput = page.locator('#arr_city0');
    this.departDateInput = page.locator('#dept_date0');
    this.searchButton = page.getByRole('button', { name: 'Search Flights' });
  }

  // Select One-way
  async selectOneWay() {
    await this.oneWayRadio.click();
  }

  // Select Cities
  async selectCities(from, to) {
    await this.fromInput.click();
    await this.fromInput.fill(from);
    await this.page.locator('mat-option').filter({ hasText: from }).first().click();

    await this.toInput.click();
    await this.toInput.fill(to);
    await this.page.locator('mat-option').filter({ hasText: to }).first().click();
  }

  // Select Departure Date
  async selectDepartureDate(departDate) {
    await this.departDateInput.fill(departDate);
  }

  // Search Flight
  async clickSearch() {
    await this.searchButton.click();
  }

  // Full Flow (Reusable)
  async searchOneWayFlight(from, to, departDate) {
    await this.selectOneWay();
    await this.selectCities(from, to);
    await this.selectDepartureDate(departDate);
    await this.clickSearch();
  }
}