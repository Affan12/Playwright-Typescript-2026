import { expect, type Locator, type Page } from "@playwright/test";
import { BasePage } from "@pages/base-page";

export class ProgressBarPage extends BasePage {
  protected readonly path = "/progressbar";
  readonly startButton: Locator;
  readonly stopButton: Locator;
  readonly progressBar: Locator;

  constructor(page: Page) {
    super(page);
    this.startButton = page.locator("#startButton");
    this.stopButton = page.locator("#stopButton");
    this.progressBar = page.locator("#progressBar");
  }

  async start(): Promise<void> {
    await this.startButton.click();
  }

  async stop(): Promise<void> {
    await this.stopButton.click();
  }

  async getCurrentValue(): Promise<number> {
    return Number((await this.progressBar.getAttribute("aria-valuenow")) ?? "0");
  }

  async waitUntilAtLeast(target: number, timeout = 30_000): Promise<void> {
    await expect
      .poll(async () => this.getCurrentValue(), { timeout, intervals: [250] })
      .toBeGreaterThanOrEqual(target);
  }
}
