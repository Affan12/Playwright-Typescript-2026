import { expect, type Locator, type Page } from "@playwright/test";
import { BasePage } from "@pages/base-page";

export class ScrollbarsPage extends BasePage {
  protected readonly path = "/scrollbars";
  readonly hidingButton: Locator;

  constructor(page: Page) {
    super(page);
    this.hidingButton = page.locator("#hidingButton");
  }

  async scrollHidingButtonIntoView(): Promise<void> {
    await this.hidingButton.scrollIntoViewIfNeeded();
  }

  async expectHidingButtonInViewport(): Promise<void> {
    await expect(this.hidingButton).toBeInViewport();
  }

  async clickHidingButton(): Promise<void> {
    await this.hidingButton.click();
  }
}
