import { APIRequestContext } from '@playwright/test';
import { Endpoints } from '../constants/Endpoints';

export class RefundAPI {
  constructor(private readonly request: APIRequestContext) {}

  async createRefund(payload: Record<string, unknown>) {
    return this.request.post(Endpoints.refunds.create, {
      data: payload,
    });
  }
}