import { expect, type Locator, type Page } from "@playwright/test";
import { BasePage } from "@pages/base-page";

export class DynamicIdPage extends BasePage {
  protected readonly path = "/dynamicid";
  readonly dynamicButton: Locator;

  constructor(page: Page) {
    super(page);
    this.dynamicButton = page.getByRole("button", { name: "Button with Dynamic ID" });
  }

  async expectButtonVisible(): Promise<void> {
    await expect(this.dynamicButton).toBeVisible();
  }

  async clickDynamicButton(): Promise<void> {
    await this.dynamicButton.click();
  }
}
