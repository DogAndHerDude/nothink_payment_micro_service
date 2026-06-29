export enum Currency {
  EUR = 'EUR',
  USD = 'USD',
}

export enum PaymentStatus {
  COMPLETED = 'completed',
  FAILED = 'failed',
}

export type { ISaveResult as Payment } from './gen/payments.queries';
