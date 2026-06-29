import { Injectable } from '@nestjs/common';
import {
  ChargeParams,
  ChargeResult,
  IPaymentProvider,
  SubscriptionParams,
  SubscriptionResult,
} from './payment-provider.interface';

@Injectable()
export class PaypalStubProvider implements IPaymentProvider {
  async charge(_params: ChargeParams): Promise<ChargeResult> {
    return { providerTransactionId: `paypal_${Date.now()}`, status: 'success' };
  }

  async createSubscription(
    _params: SubscriptionParams,
  ): Promise<SubscriptionResult> {
    return {
      providerSubscriptionId: `paypal_sub_${Date.now()}`,
      status: 'success',
    };
  }
}
