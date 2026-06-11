import { test, expect } from '../../src/fixtures/baseFixture';
import { PaymentPage } from '../../src/pages/PaymentPage';

test.describe('Payment activity', () => {
  test('submits a payment successfully', async ({ page }) => {
    await page.goto("");

    const paymentPage = new PaymentPage(page);
    await paymentPage.submitPayment('100.00', 'USD');

    await expect(page.locator('#status')).toHaveText('Payment submitted successfully');
    await expect(paymentPage.amountInput).toHaveValue('100.00');
  });
});