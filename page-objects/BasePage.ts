import { Page } from '@playwright/test';

export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(url: string) {
    await this.page.goto(url);
  }
  async waitForURL(urlPattern: string, timeout: number = 5000) {
    await this.page.waitForURL(urlPattern, { timeout });
  }

  getUrl(): string {
    return this.page.url();
  }
  async clearLocalStorage() {
    await this.page.evaluate(() => {
      localStorage.clear();
    });
  }

  async getLocalStorage(key: string): Promise<string | null> {
    return await this.page.evaluate((storageKey: string) => {
      return localStorage.getItem(storageKey);
    }, key);
  }

  async setLocalStorage(key: string, value: string) {
    await this.page.evaluate(({ storageKey, storageValue }) => {
      localStorage.setItem(storageKey, storageValue);
    }, { storageKey: key, storageValue: value });
  }

  async waitForTimeout(ms: number) {
    await this.page.waitForTimeout(ms);
  }

  async clearCookies() {
    await this.page.context().clearCookies();
  }

  async reload() {
    await this.page.reload();
  }
}
