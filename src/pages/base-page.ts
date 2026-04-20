import type { Locator, Page, Response } from "@playwright/test";

export abstract class BasePage {
  protected readonly page: Page;
  protected abstract readonly path: string;

  constructor(page: Page) {
    this.page = page;
  }

  async open(): Promise<Response | null> {
    return this.page.goto(this.path);
  }

  locator(selector: string): Locator {
    return this.page.locator(selector);
  }
}
