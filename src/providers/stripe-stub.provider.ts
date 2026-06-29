import { Injectable } from '@nestjs/common';
import {
  ChargeParams,
  ChargeResult,
  IPaymentProvider,
  SubscriptionParams,
  SubscriptionResult,
} from './payment-provider.interface';

@Injectable()
export class StripeStubProvider implements IPaymentProvider {
  async charge(_params: ChargeParams): Promise<ChargeResult> {
    return { providerTransactionId: `stripe_${Date.now()}`, status: 'success' };
  }

  async createSubscription(
    _params: SubscriptionParams,
  ): Promise<SubscriptionResult> {
    return {
      providerSubscriptionId: `stripe_sub_${Date.now()}`,
      status: 'success',
    };
  }
}
