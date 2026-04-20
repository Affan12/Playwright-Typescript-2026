import { expect, type Locator, type Page } from "@playwright/test";
import { BasePage } from "@pages/base-page";

export class SampleAppPage extends BasePage {
  protected readonly path = "/sampleapp";
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly status: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('input[name="UserName"]');
    this.passwordInput = page.locator('input[name="Password"]');
    this.loginButton = page.locator("#login");
    this.status = page.locator("#loginstatus");
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async logout(): Promise<void> {
    await this.loginButton.click();
  }

  async expectLoggedIn(username: string): Promise<void> {
    await expect(this.status).toHaveText(`Welcome, ${username}!`);
    await expect(this.loginButton).toHaveText("Log Out");
  }

  async expectLoggedOut(): Promise<void> {
    await expect(this.status).toHaveText("User logged out.");
  }
}
