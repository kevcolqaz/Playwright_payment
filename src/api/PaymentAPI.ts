import { APIRequestContext } from '@playwright/test';
import { Endpoints } from '../constants/Endpoints';

export class PaymentAPI {
  constructor(private readonly request: APIRequestContext) {}

  async createPayment(payload: Record<string, unknown>) {
    return this.request.post(Endpoints.payments.create, {
      data: payload,
    });
  }
}