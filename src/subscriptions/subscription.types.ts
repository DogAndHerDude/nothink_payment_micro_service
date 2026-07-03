import type { ISaveResult } from './gen/subscriptions.queries';

export enum SubscriptionStatus {
  ACTIVE = 'active',
  CANCELLED = 'cancelled',
  EXPIRED = 'expired',
}

export type Subscription = Omit<ISaveResult, 'status'> & {
  status: SubscriptionStatus;
};

export type CreateSubscriptionRequest = {
  idempotency_key: string;
  provider: string;
  amount_cents: number;
  currency: string;
  subscription_type: string;
  length_days: number;
};

export type ModifySubscriptionRequest = {
  external_id: string;
  idempotency_key: string;
  provider: string;
  subscription_type: string;
  length_days: number;
  amount_cents: number;
  currency: string;
};

export type CancelSubscriptionRequest = {
  external_id: string;
  provider: string;
};

export type UpdateSubscriptionJobData = {
  externalId: string;
  subscriptionType?: string;
  lengthDays?: number;
  startDate?: string;
  endDate?: string;
  cancelledAt?: string;
  status?: SubscriptionStatus;
};
