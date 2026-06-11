export const Endpoints = {
  auth: {
    login: '/api/auth/login',
  },
  payments: {
    create: '/api/payments',
  },
  refunds: {
    create: '/api/refunds',
  },
  transactions: {
    search: '/api/transactions',
  },
} as const;