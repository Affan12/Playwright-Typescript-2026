import { expect, type Locator, type Page } from "@playwright/test";
import { BasePage } from "@pages/base-page";

export class VisibilityPage extends BasePage {
  protected readonly path = "/visibility";
  readonly hideButton: Locator;
  readonly removedButton: Locator;
  readonly zeroWidthButton: Locator;
  readonly overlappedButton: Locator;
  readonly transparentButton: Locator;
  readonly invisibleButton: Locator;
  readonly notDisplayedButton: Locator;
  readonly offscreenButton: Locator;

  constructor(page: Page) {
    super(page);
    this.hideButton = page.locator("#hideButton");
    this.removedButton = page.locator("#removedButton");
    this.zeroWidthButton = page.locator("#zeroWidthButton");
    this.overlappedButton = page.locator("#overlappedButton");
    this.transparentButton = page.locator("#transparentButton");
    this.invisibleButton = page.locator("#invisibleButton");
    this.notDisplayedButton = page.locator("#notdisplayedButton");
    this.offscreenButton = page.locator("#offscreenButton");
  }

  async clickHide(): Promise<void> {
    await this.hideButton.click();
  }

  async expectPostHideVisibility(): Promise<void> {
    await expect(this.hideButton).toBeVisible();
    await expect(this.removedButton).toBeHidden();
    await expect(this.zeroWidthButton).toBeHidden();
    await expect(this.overlappedButton).toBeVisible();
    await expect(this.transparentButton).toHaveCSS("opacity", "0");
    await expect(this.invisibleButton).toBeHidden();
    await expect(this.notDisplayedButton).toBeHidden();
    await expect(this.offscreenButton).not.toBeInViewport();
  }
}
