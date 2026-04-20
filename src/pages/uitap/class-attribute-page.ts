import type { Locator, Page } from "@playwright/test";
import { BasePage } from "@pages/base-page";

export class ClassAttributePage extends BasePage {
  protected readonly path = "/classattr";
  readonly primaryButton: Locator;

  constructor(page: Page) {
    super(page);
    this.primaryButton = page.locator("button.btn-primary");
  }

  async clickPrimaryAndCaptureAlert(): Promise<string> {
    const messagePromise = new Promise<string>((resolve) => {
      this.page.once("dialog", async (dialog) => {
        const msg = dialog.message();
        await dialog.accept();
        resolve(msg);
      });
    });

    await this.primaryButton.click();
    return messagePromise;
  }
}
