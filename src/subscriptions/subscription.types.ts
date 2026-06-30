import type { ISaveResult } from './gen/subscriptions.queries';

export enum SubscriptionStatus {
  ACTIVE = 'active',
  CANCELLED = 'cancelled',
  EXPIRED = 'expired',
}

export type Subscription = Omit<ISaveResult, 'status'> & {
  status: SubscriptionStatus;
};
