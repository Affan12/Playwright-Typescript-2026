import { expect, type Locator, type Page } from "@playwright/test";
import { BasePage } from "@pages/base-page";

export class ClickPage extends BasePage {
  protected readonly path = "/click";
  readonly badButton: Locator;

  constructor(page: Page) {
    super(page);
    this.badButton = page.locator("#badButton");
  }

  async expectInitiallyPrimary(): Promise<void> {
    await expect(this.badButton).toHaveClass(/btn-primary/);
  }

  async clickBadButton(): Promise<void> {
    await this.badButton.click();
  }

  async expectClickRegistered(): Promise<void> {
    await expect(this.badButton).toHaveClass(/btn-success/);
  }
}
