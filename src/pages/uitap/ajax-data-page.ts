import { expect, type Locator, type Page } from "@playwright/test";
import { BasePage } from "@pages/base-page";

export class AjaxDataPage extends BasePage {
  protected readonly path = "/ajax";
  readonly triggerButton: Locator;
  readonly content: Locator;

  constructor(page: Page) {
    super(page);
    this.triggerButton = page.getByRole("button", { name: "Button Triggering AJAX Request" });
    this.content = page.locator("#content");
  }

  async triggerAjax(): Promise<void> {
    await this.triggerButton.click();
  }

  async expectContentLoaded(timeout = 25_000): Promise<void> {
    await expect(this.content).toHaveText(/Data loaded with AJAX get request\./, { timeout });
  }
}
