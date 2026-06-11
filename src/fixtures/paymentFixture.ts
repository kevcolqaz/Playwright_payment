import { test as base } from './baseFixture';
import { PaymentPage } from '../pages/PaymentPage';
import { RefundPage } from '../pages/RefundPage';

type PaymentFixtures = {
  paymentPage: PaymentPage;
  refundPage: RefundPage;
};

export const test = base.extend<PaymentFixtures>({
  paymentPage: async ({ page }, use) => {
    await use(new PaymentPage(page));
  },
  refundPage: async ({ page }, use) => {
    await use(new RefundPage(page));
  },
});

export const expect = test.expect;