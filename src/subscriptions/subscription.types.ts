export enum SubscriptionStatus {
  ACTIVE = 'active',
  CANCELLED = 'cancelled',
  EXPIRED = 'expired',
}

export type { ISaveResult as Subscription } from './gen/subscriptions.queries';
