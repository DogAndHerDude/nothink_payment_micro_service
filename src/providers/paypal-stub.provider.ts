import { Injectable } from '@nestjs/common';
import {
  CancelSubscriptionParams,
  ChargeParams,
  ChargeResult,
  IPaymentProvider,
  ModifySubscriptionParams,
  ModifySubscriptionResult,
  SubscriptionParams,
  SubscriptionResult,
} from './payment-provider.interface';

@Injectable()
export class PaypalStubProvider implements IPaymentProvider {
  async charge(_params: ChargeParams): Promise<ChargeResult> {
    return { providerTransactionId: `paypal_${Date.now()}`, status: 'success' };
  }

  async createSubscription(_params: SubscriptionParams): Promise<SubscriptionResult> {
    return {
      providerSubscriptionId: `paypal_sub_${Date.now()}`,
      providerTransactionId: `paypal_txn_${Date.now()}`,
      status: 'success',
    };
  }

  async modifySubscription(_params: ModifySubscriptionParams): Promise<ModifySubscriptionResult> {
    return { providerTransactionId: `paypal_txn_${Date.now()}`, status: 'success' };
  }

  async cancelSubscription(_params: CancelSubscriptionParams): Promise<void> {}
}
