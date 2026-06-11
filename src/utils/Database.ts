export class Database {
  async connect(): Promise<void> {
    throw new Error('Database process is not implemented yet.');
  }

  async query<T = unknown>(_sql: string, _params: unknown[] = []): Promise<T[]> {
    throw new Error('Database process is not implemented yet.');
  }

  async close(): Promise<void> {
    return;
  }
}