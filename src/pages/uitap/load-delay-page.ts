import { expect, type Locator, type Page } from "@playwright/test";
import { BasePage } from "@pages/base-page";

export class LoadDelayPage extends BasePage {
  protected readonly path = "/loaddelay";
  readonly delayedButton: Locator;

  constructor(page: Page) {
    super(page);
    this.delayedButton = page.getByRole("button", { name: "Button Appearing After Delay" });
  }

  async expectAndClickDelayedButton(): Promise<void> {
    await expect(this.delayedButton).toBeVisible();
    await this.delayedButton.click();
  }
}
