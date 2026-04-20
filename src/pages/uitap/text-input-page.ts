import { expect, type Locator, type Page } from "@playwright/test";
import { BasePage } from "@pages/base-page";

export class TextInputPage extends BasePage {
  protected readonly path = "/textinput";
  readonly newNameInput: Locator;
  readonly updatingButton: Locator;

  constructor(page: Page) {
    super(page);
    this.newNameInput = page.locator("#newButtonName");
    this.updatingButton = page.locator("#updatingButton");
  }

  async setNewButtonName(name: string): Promise<void> {
    await this.newNameInput.fill(name);
  }

  async clickUpdatingButton(): Promise<void> {
    await this.updatingButton.click();
  }

  async expectButtonCaption(expected: string): Promise<void> {
    await expect(this.updatingButton).toHaveText(expected);
  }
}
