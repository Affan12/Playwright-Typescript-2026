import { expect, type Locator, type Page } from "@playwright/test";
import { BasePage } from "@pages/base-page";

export class ClientSideDelayPage extends BasePage {
  protected readonly path = "/clientdelay";
  readonly triggerButton: Locator;
  readonly content: Locator;

  constructor(page: Page) {
    super(page);
    this.triggerButton = page.getByRole("button", { name: "Button Triggering Client Side Logic" });
    this.content = page.locator("#content");
  }

  async triggerCalculation(): Promise<void> {
    await this.triggerButton.click();
  }

  async expectCalculationFinished(timeout = 25_000): Promise<void> {
    await expect(this.content).toBeVisible({ timeout });
    await expect(this.content).toContainText(/Data calculated on the client side\./);
  }
}
