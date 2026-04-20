import { expect, type Locator, type Page } from "@playwright/test";
import { BasePage } from "@pages/base-page";

export class MouseOverPage extends BasePage {
  protected readonly path = "/mouseover";
  readonly initialLink: Locator;
  readonly activeLink: Locator;
  readonly clickCount: Locator;

  constructor(page: Page) {
    super(page);
    this.initialLink = page.locator('a[title="Click me"]');
    this.activeLink = page.locator('a[title="Active Link"]');
    this.clickCount = page.locator("#clickCount");
  }

  async hoverClickMe(): Promise<void> {
    await this.initialLink.hover();
  }

  async clickActiveLink(times = 1): Promise<void> {
    for (let i = 0; i < times; i++) {
      await this.activeLink.click();
    }
  }

  async expectClickCount(expected: number): Promise<void> {
    await expect(this.clickCount).toHaveText(String(expected));
  }
}
