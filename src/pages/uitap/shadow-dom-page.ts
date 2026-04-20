import { expect, type Locator, type Page } from "@playwright/test";
import { BasePage } from "@pages/base-page";

export class ShadowDomPage extends BasePage {
  protected readonly path = "/shadowdom";
  readonly generateButton: Locator;
  readonly guidInput: Locator;

  constructor(page: Page) {
    super(page);
    this.generateButton = page.locator("#buttonGenerate");
    this.guidInput = page.locator("guid-generator").locator("input");
  }

  async generate(): Promise<void> {
    await this.generateButton.click();
  }

  async getGuid(): Promise<string> {
    await expect(this.guidInput).not.toHaveValue("", { timeout: 5_000 });
    return this.guidInput.inputValue();
  }
}
