import { test as base } from '@playwright/test';
import { PaymentAPI } from '../api/PaymentAPI';
import { RefundAPI } from '../api/RefundAPI';
import { AuthAPI } from '../api/AuthAPI';

type ApiFixtures = {
  paymentAPI: PaymentAPI;
  refundAPI: RefundAPI;
  authAPI: AuthAPI;
};

export const test = base.extend<ApiFixtures>({
  paymentAPI: async ({ request }, use) => {
    await use(new PaymentAPI(request));
  },
  refundAPI: async ({ request }, use) => {
    await use(new RefundAPI(request));
  },
  authAPI: async ({ request }, use) => {
    await use(new AuthAPI(request));
  },
});

export const expect = test.expect;