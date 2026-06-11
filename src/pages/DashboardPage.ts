import { Page, Locator } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly header: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = page.getByRole('heading');
  }

  async waitForLoad(): Promise<void> {
    await this.header.first().waitFor();
  }
}