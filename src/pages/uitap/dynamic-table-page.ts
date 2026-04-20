import { expect, type Locator, type Page } from "@playwright/test";
import { BasePage } from "@pages/base-page";

export class DynamicTablePage extends BasePage {
  protected readonly path = "/dynamictable";
  readonly warningLabel: Locator;
  readonly columnHeaders: Locator;

  constructor(page: Page) {
    super(page);
    this.warningLabel = page.locator("p.bg-warning");
    this.columnHeaders = page.locator('[role="columnheader"]');
  }

  async getChromeCpuLabelValue(): Promise<string> {
    const labelText = (await this.warningLabel.textContent())?.trim() ?? "";
    return labelText.replace(/^Chrome CPU:\s*/i, "");
  }

  async getChromeCpuCellText(): Promise<string> {
    const headers = await this.columnHeaders.allInnerTexts();
    const cpuIndex = headers.findIndex((h) => h.trim() === "CPU");
    expect(cpuIndex).toBeGreaterThanOrEqual(0);

    const chromeRow = this.page.locator('[role="row"]', { hasText: "Chrome" });
    return (await chromeRow.locator('[role="cell"]').nth(cpuIndex).innerText()).trim();
  }

  async expectChromeCpuMatchesLabel(): Promise<void> {
    const label = await this.getChromeCpuLabelValue();
    const cell = await this.getChromeCpuCellText();
    expect(cell).toBe(label);
  }
}
