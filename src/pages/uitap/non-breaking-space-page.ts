import { expect, type Locator, type Page } from "@playwright/test";
import { BasePage } from "@pages/base-page";

export class NonBreakingSpacePage extends BasePage {
  protected readonly path = "/nbsp";
  readonly myButton: Locator;

  constructor(page: Page) {
    super(page);
    this.myButton = page.locator("button").filter({ hasText: /My\s+Button/ });
  }

  async expectMyButtonVisible(): Promise<void> {
    await expect(this.myButton).toBeVisible();
  }

  async clickMyButton(): Promise<void> {
    await this.myButton.click();
  }
}
