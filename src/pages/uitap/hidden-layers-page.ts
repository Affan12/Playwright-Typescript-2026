import { expect, type Locator, type Page } from "@playwright/test";
import { BasePage } from "@pages/base-page";

export class HiddenLayersPage extends BasePage {
  protected readonly path = "/hiddenlayers";
  readonly greenButton: Locator;

  constructor(page: Page) {
    super(page);
    this.greenButton = page.locator("#greenButton");
  }

  async clickGreen(): Promise<void> {
    await this.greenButton.click();
  }

  async expectSecondClickBlocked(): Promise<void> {
    await expect(async () => {
      await this.greenButton.click({ timeout: 2_000, trial: true });
    }).rejects.toThrow();
  }
}
