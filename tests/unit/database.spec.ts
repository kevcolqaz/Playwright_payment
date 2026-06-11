import { test, expect } from '@playwright/test';
import { Database } from '../../src/utils/Database';

test.describe('Database placeholder behavior', () => {
  test('throws a not implemented error for connect', async () => {
    const database = new Database();

    await expect(database.connect()).rejects.toThrow(/not implemented/i);
  });

  test('throws a not implemented error for query', async () => {
    const database = new Database();

    await expect(database.query('select 1')).rejects.toThrow(/not implemented/i);
  });
});