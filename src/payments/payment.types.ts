import type { ISaveResult } from './gen/payments.queries';

export enum Currency {
  EUR = 'EUR',
  USD = 'USD',
}

export enum PaymentStatus {
  COMPLETED = 'completed',
  FAILED = 'failed',
}

export type Payment = Omit<ISaveResult, 'currency' | 'status'> & {
  currency: Currency;
  status: PaymentStatus;
};
