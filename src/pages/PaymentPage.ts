import { Page, Locator } from '@playwright/test';

export class PaymentPage {
  readonly page: Page;
  readonly amountInput: Locator;
  readonly currencySelect: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.amountInput = page.getByLabel('Amount');
    this.currencySelect = page.getByLabel('Currency');
    this.submitButton = page.getByRole('button', { name: 'Submit Payment' });
  }

  async submitPayment(amount: string, currency: string): Promise<void> {
    await this.amountInput.fill(amount);
    await this.currencySelect.selectOption(currency);
    await this.submitButton.click();
  }
}