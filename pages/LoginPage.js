import { expect } from '@playwright/test'; 
// 🟢 Import expect so we can perform assertions inside this page object class

export class LoginPage {

  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // ---------- Common Locators ----------
    // 🟢 Locator for "My Account" link which opens the login/signup modal
    this.myAccountLink = page.locator('a:has-text("My Account")');

    // 🟢 Locator for the email textbox in the login modal
    this.emailInput = page.getByRole('textbox', { name: 'Email', exact: true });

    // ---------- Password Login ----------
    // 🟢 Button that switches the login method from OTP to password
    this.loginWithPasswordBtn = page.locator('button:has-text("Login with Password")');
   // 🟢 forgot password link in the login modal
    this.forgotPasswordLink = page.getByText('Forgot your password?');
    // 🟢 Password input field
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });

    // 🟢 Login submit button
    this.loginButton = page.getByRole('button', { name: 'Login' });

    // 🟢 Error message shown when wrong credentials are entered
    this.passwordError = page.getByText('Wrong credentials.');

    // 🟢 Greeting text shown after successful login
    this.userGreeting = page.locator(".hello");

    // 🟢 Duplicate locator for wrong credential message (same as above)
    this.passwordError = page.getByText('Wrong credentials.');

    // ---------- OTP Login ----------
    // 🟢 Button that requests OTP to the entered email
    this.getOtpButton = page.getByRole('button', { name: 'Get OTP' });

    // 🟢 Locator for OTP input boxes (6 separate inputs)
    this.otpInputs = page.locator('input.otp-input');

    // 🟢 Error message displayed when incorrect OTP is entered
    this.otpError = page.getByText('OTP verification failed.');

    // ---------- OTP sent message ----------
    // 🟢 Message shown after clicking "Get OTP"
    // 🟢 Used to confirm OTP request was successful
    this.otpSentMessage = page.getByText('We have sent an OTP on Email ID');
  };

  // ---------- Navigation ----------
  async goto() {
    // 🟢 Opens the Travelstart website
    await this.page.goto('https://www.travelstart.co.za/');
  }

  async openLogin() {
    // 🟢 Clicks the "My Account" link to open the login popup
    await this.myAccountLink.click();
  }

  // ---------- Login With Password ----------
  async loginWithPassword(email, password) {

    // 🟢 Opens login popup
    await this.openLogin();

    // 🟢 Enters email
    await this.emailInput.fill(email);

    // 🟢 Switch login mode to password login
    await this.loginWithPasswordBtn.click();

    // 🟢 Enters password
    await this.passwordInput.fill(password);

    // 🟢 Submits login form
    await this.loginButton.click();
  }

  // ---------- Request OTP ----------
  async requestOtp(email) {

    // 🟢 Opens login popup
    await this.openLogin();

    // 🟢 Enters email address
    await this.emailInput.fill(email);

    // 🟢 Clicks "Get OTP" to request OTP
    await this.getOtpButton.click();

    // 🟢 Small wait to allow backend to process OTP request
    await this.page.waitForTimeout(1000);

    // 🟢 Assertion to confirm OTP request message appears
    //await expect(this.otpSentMessage).toBeVisible();
  }

  // ---------- Enter OTP ----------
  async enterOtp(code) {

    // 🟢 Splits the OTP string into individual digits
    const digits = code.split('');

    // 🟢 Loops through each OTP box and fills one digit
    for (let i = 0; i < digits.length; i++) {
      await this.otpInputs.nth(i).fill(digits[i]);
    }

  }

  // ✅ Even Better (Most Stable)
  // 🟢 Alternative approach: type the OTP like a real user
  // 🟢 This works better for some OTP fields that auto-focus next box

  // async enterOtp(code) {
  //   await this.otpInputs.first().click();
  //   await this.page.keyboard.type(code);
  // }

}