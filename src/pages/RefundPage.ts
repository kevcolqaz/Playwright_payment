import { Page, Locator } from '@playwright/test';

export class RefundPage {
  readonly page: Page;
  readonly transactionIdInput: Locator;
  readonly amountInput: Locator;
  readonly refundButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.transactionIdInput = page.getByLabel('Transaction ID');
    this.amountInput = page.getByLabel('Amount');
    this.refundButton = page.getByRole('button', { name: 'Submit Refund' });
  }

  async submitRefund(transactionId: string, amount: string): Promise<void> {
    await this.transactionIdInput.fill(transactionId);
    await this.amountInput.fill(amount);
    await this.refundButton.click();
  }
}