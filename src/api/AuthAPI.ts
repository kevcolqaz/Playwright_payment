import { APIRequestContext } from '@playwright/test';
import { Endpoints } from '../constants/Endpoints';

export class AuthAPI {
  constructor(private readonly request: APIRequestContext) {}

  async login(username: string, password: string) {
    return this.request.post(Endpoints.auth.login, {
      data: { username, password },
    });
  }
}