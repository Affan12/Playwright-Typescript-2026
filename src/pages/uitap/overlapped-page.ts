import { expect, type Locator, type Page } from "@playwright/test";
import { BasePage } from "@pages/base-page";

export class OverlappedPage extends BasePage {
  protected readonly path = "/overlapped";
  readonly idInput: Locator;

  constructor(page: Page) {
    super(page);
    this.idInput = page.locator("#id");
  }

  async setId(value: string): Promise<void> {
    await this.idInput.scrollIntoViewIfNeeded();
    await this.idInput.fill(value);
  }

  async expectIdValue(expected: string): Promise<void> {
    await expect(this.idInput).toHaveValue(expected);
  }
}
