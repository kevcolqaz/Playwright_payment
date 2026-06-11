import { PaymentAPI } from '../api/PaymentAPI';
import { PaymentPage } from '../pages/PaymentPage';

export class PaymentService {
  constructor(
    private readonly paymentPage: PaymentPage,
    private readonly paymentAPI: PaymentAPI,
  ) {}

  async createViaUI(amount: string, currency: string): Promise<void> {
    await this.paymentPage.submitPayment(amount, currency);
  }

  async createViaAPI(payload: Record<string, unknown>) {
    return this.paymentAPI.createPayment(payload);
  }
}