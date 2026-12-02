import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly error: Locator;
  readonly loginButton: Locator;

  constructor(private readonly page: Page) {
    this.error = page.getByTestId('error');
    this.loginButton = page.getByTestId('login-button');
  }

  async goto() {
    await this.page.goto('/');
  }

  async login(username: string, password: string) {
    await this.page.getByTestId('username').fill(username);
    await this.page.getByTestId('password').fill(password);
    await this.loginButton.click();
  }
}
