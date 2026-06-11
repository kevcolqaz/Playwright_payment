import { Page, Locator } from '@playwright/test';

export class TransactionPage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.getByLabel('Search');
    this.searchButton = page.getByRole('button', { name: 'Search' });
  }

  async search(transactionId: string): Promise<void> {
    await this.searchInput.fill(transactionId);
    await this.searchButton.click();
  }
}