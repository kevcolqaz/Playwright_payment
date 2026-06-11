import { RefundAPI } from '../api/RefundAPI';
import { RefundPage } from '../pages/RefundPage';

export class RefundService {
  constructor(
    private readonly refundPage: RefundPage,
    private readonly refundAPI: RefundAPI,
  ) {}

  async createViaUI(transactionId: string, amount: string): Promise<void> {
    await this.refundPage.submitRefund(transactionId, amount);
  }

  async createViaAPI(payload: Record<string, unknown>) {
    return this.refundAPI.createRefund(payload);
  }
}