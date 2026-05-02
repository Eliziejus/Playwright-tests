import { Page, Locator } from '@playwright/test';

/**
 * Page Object Model for the Playwright Demo Drag & Drop page
 * URL: https://demo.playwright.dev/draganddrop
 */
export class DragPage {
  readonly page: Page;
  readonly firstBox: Locator;
  readonly secondBox: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstBox = page.locator('#box1');
    this.secondBox = page.locator('#box2');
  }

  async goto() {
    await this.page.goto('/draganddrop');
  }

  async dragFirstToSecond() {
    await this.firstBox.dragTo(this.secondBox);
  }

  async getFirstBoxText(): Promise<string> {
    return await this.firstBox.innerText();
  }

  async getSecondBoxText(): Promise<string> {
    return await this.secondBox.innerText();
  }
}
