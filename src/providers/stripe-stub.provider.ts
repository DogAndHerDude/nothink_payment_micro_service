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

type StripeSubscriptionRequest = {
  customer: string;
  items: Array<{
    price_data: {
      currency: string;
      unit_amount: number;
      recurring: { interval: 'day'; interval_count: number };
      product_data: { name: string };
    };
  }>;
  expand: ['latest_invoice.payment_intent'];
};

type StripeSubscriptionResponse = {
  id: string;
  object: 'subscription';
  status: 'active' | 'past_due' | 'incomplete' | 'canceled' | 'trialing';
  customer: string;
  created: number;
  current_period_start: number;
  current_period_end: number;
  items: {
    object: 'list';
    data: Array<{
      id: string;
      price: { id: string; currency: string; unit_amount: number };
    }>;
  };
  latest_invoice: {
    id: string;
    payment_intent: {
      id: string;
      status: 'succeeded' | 'processing' | 'requires_action';
    };
  };
};

function stripeId(prefix: string): string {
  const ts = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 16).toUpperCase();
  return `${prefix}_${ts}${rand}`;
}

@Injectable()
export class StripeStubProvider implements IPaymentProvider {
  async charge(_params: ChargeParams): Promise<ChargeResult> {
    return { providerTransactionId: stripeId('pi'), status: 'success' };
  }

  async createSubscription(params: SubscriptionParams): Promise<SubscriptionResult> {
    const now = Math.floor(Date.now() / 1000);

    const request: StripeSubscriptionRequest = {
      customer: `cus_${params.userId}`,
      items: [
        {
          price_data: {
            currency: params.currency.toLowerCase(),
            unit_amount: params.amountCents,
            recurring: {
              interval: 'day',
              interval_count: params.lengthDays,
            },
            product_data: {
              name: params.subscriptionType,
            },
          },
        },
      ],
      expand: ['latest_invoice.payment_intent'],
    };

    const response: StripeSubscriptionResponse = {
      id: stripeId('sub'),
      object: 'subscription',
      status: 'active',
      customer: request.customer,
      created: now,
      current_period_start: now,
      current_period_end: now + params.lengthDays * 86400,
      items: {
        object: 'list',
        data: [
          {
            id: stripeId('si'),
            price: {
              id: stripeId('price'),
              currency: params.currency.toLowerCase(),
              unit_amount: params.amountCents,
            },
          },
        ],
      },
      latest_invoice: {
        id: stripeId('in'),
        payment_intent: {
          id: stripeId('pi'),
          status: 'succeeded',
        },
      },
    };

    return {
      providerSubscriptionId: response.id,
      providerTransactionId: response.latest_invoice.payment_intent.id,
      status: 'success',
    };
  }

  async modifySubscription(_params: ModifySubscriptionParams): Promise<ModifySubscriptionResult> {
    return { providerTransactionId: stripeId('pi'), status: 'success' };
  }

  async cancelSubscription(_params: CancelSubscriptionParams): Promise<void> {}
}
