import type { Dialog, Locator, Page } from "@playwright/test";
import { BasePage } from "@pages/base-page";

export interface CapturedDialog {
  type: string;
  message: string;
}

export class AlertsPage extends BasePage {
  protected readonly path = "/alerts";
  readonly alertButton: Locator;
  readonly confirmButton: Locator;
  readonly promptButton: Locator;

  constructor(page: Page) {
    super(page);
    this.alertButton = page.locator("#alertButton");
    this.confirmButton = page.locator("#confirmButton");
    this.promptButton = page.locator("#promptButton");
  }

  startDialogRecorder(): CapturedDialog[] {
    const captured: CapturedDialog[] = [];
    this.page.on("dialog", async (dialog: Dialog) => {
      captured.push({ type: dialog.type(), message: dialog.message() });
      await dialog.accept();
    });
    return captured;
  }

  async clickAlertAndCapture(): Promise<CapturedDialog> {
    const dialogPromise = new Promise<CapturedDialog>((resolve) => {
      this.page.once("dialog", async (dialog: Dialog) => {
        const captured: CapturedDialog = {
          type: dialog.type(),
          message: dialog.message()
        };
        await dialog.accept();
        resolve(captured);
      });
    });
    await this.alertButton.click();
    return dialogPromise;
  }

  async clickConfirm(): Promise<void> {
    await this.confirmButton.click();
  }
}
