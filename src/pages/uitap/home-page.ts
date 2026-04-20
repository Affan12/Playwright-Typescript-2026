import { expect, type Locator, type Page } from "@playwright/test";
import { BasePage } from "@pages/base-page";

export class HomePage extends BasePage {
  protected readonly path = "/";
  readonly heading: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole("heading", { name: /UI Test Automation/i });
  }

  async expectLoaded(): Promise<void> {
    await expect(this.heading).toBeVisible();
    await expect(this.page).toHaveTitle(/UI Test Automation Playground/i);
  }
}
