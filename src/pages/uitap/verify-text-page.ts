import { expect, type Locator, type Page } from "@playwright/test";
import { BasePage } from "@pages/base-page";

export class VerifyTextPage extends BasePage {
  protected readonly path = "/verifytext";
  readonly welcome: Locator;

  constructor(page: Page) {
    super(page);
    this.welcome = page.getByText(/Welcome\s+UserName!/).first();
  }

  async expectWelcomeVisible(): Promise<void> {
    await expect(this.welcome).toBeVisible();
  }
}
