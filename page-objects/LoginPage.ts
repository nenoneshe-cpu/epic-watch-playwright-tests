import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {

  readonly emailField: Locator;
  readonly passwordField: Locator;
  readonly signInButton: Locator;
  readonly errorMessage: Locator;
  readonly epicWatchHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.emailField = page.getByRole('textbox', { name: 'Email address' });
    this.passwordField = page.getByRole('textbox', { name: 'Password' });
    this.signInButton = page.getByRole('button', { name: 'Sign In' });
    this.errorMessage = page.getByText('Invalid email or password');
    this.epicWatchHeading = page.getByRole('heading', { name: 'Epic Watch' });;
  }

  async navigateToLogin() {
    await this.goto('http://localhost:8000/index.html');
  }

  async fillEmail(email: string) {
    await this.emailField.fill(email);
  }

  async fillPassword(password: string) {
    await this.passwordField.fill(password);
  }


  async clickSignIn() {
    await this.signInButton.waitFor({ state: 'visible', timeout: 5000 });
    await this.waitForTimeout(100);
    await this.signInButton.click();
  }

  async login(email: string, password: string) {
    await this.fillEmail(email);
    await this.fillPassword(password);
    await this.clickSignIn();
  }

  async verifyEmailFieldVisible() {
    await expect(this.emailField).toBeVisible();
  }


  async verifyPasswordFieldVisible() {
    await expect(this.passwordField).toBeVisible();
  }


  async verifySignInButtonVisible() {
    await expect(this.signInButton).toBeVisible();
  }

  async verifyErrorMessage(expectedText: string) {
    await expect(this.errorMessage).toBeVisible({ timeout: 5000 });
    const errorText = await this.errorMessage.textContent();
    expect(errorText).toContain(expectedText);
  }

  async verifyUrlOnLoginPage() {
    expect(this.getUrl()).toContain('index.html');
  }

  async validationMessageErrorEmail() {
    const validationMessage = await this.emailField.evaluate(el => (el as HTMLInputElement).validationMessage);
    expect(validationMessage).toBe('Please fill out this field.');

  }
  async validationMessageErrorPassword() {
    const validationMessage = await this.passwordField.evaluate(el => (el as HTMLInputElement).validationMessage);
    expect(validationMessage).toBe('Please fill out this field.');

  }

  async clearEmailField() {
    await this.emailField.clear();
  }

  async clearPasswordField() {
    await this.passwordField.clear();
  }

  async isEmailFieldEmpty() {
    const value = await this.emailField.inputValue();
    return value.length === 0;
  }

  async isPasswordFieldEmpty() {
    const value = await this.passwordField.inputValue();
    return value.length === 0;
  }

  async setupCleanState() {
    await this.clearCookies();
    await this.navigateToLogin();
    await this.clearLocalStorage();
    await this.reload();
  }

  async pauseOnLogin() {
    await this.page.pause();
  }
}
