export const PAYMENT_PROVIDERS = 'PAYMENT_PROVIDERS';

export type ChargeParams = {
  amountCents: number;
  currency: string;
  userId: number;
};

export type ChargeResult = {
  providerTransactionId: string;
  status: 'success';
};

export type SubscriptionParams = {
  amountCents: number;
  currency: string;
  userId: number;
  subscriptionType: string;
  lengthDays: number;
};

export type SubscriptionResult = {
  providerSubscriptionId: string;
  providerTransactionId: string;
  status: 'success';
};

export type ModifySubscriptionParams = {
  externalId: string;
  subscriptionType: string;
  lengthDays: number;
  amountCents: number;
  currency: string;
  userId: number;
};

export type ModifySubscriptionResult = {
  providerTransactionId: string;
  status: 'success';
};

export type CancelSubscriptionParams = {
  externalId: string;
  userId: number;
};

export interface IPaymentProvider {
  charge(params: ChargeParams): Promise<ChargeResult>;
  createSubscription(params: SubscriptionParams): Promise<SubscriptionResult>;
  modifySubscription(params: ModifySubscriptionParams): Promise<ModifySubscriptionResult>;
  cancelSubscription(params: CancelSubscriptionParams): Promise<void>;
}
