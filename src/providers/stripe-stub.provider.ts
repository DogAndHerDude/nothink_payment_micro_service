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

type StripePaymentIntentRequest = {
  amount: number;
  currency: string;
  customer: string;
  confirm: true;
  automatic_payment_methods: {
    enabled: true;
    allow_redirects: 'never';
  };
};

type StripePaymentIntentResponse = {
  id: string;
  object: 'payment_intent';
  amount: number;
  currency: string;
  status: 'succeeded' | 'processing' | 'requires_payment_method' | 'requires_action';
  customer: string;
  created: number;
  charges: {
    object: 'list';
    data: Array<{
      id: string;
      amount: number;
      currency: string;
      status: 'succeeded' | 'pending' | 'failed';
      paid: boolean;
    }>;
  };
};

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
  async charge(params: ChargeParams): Promise<ChargeResult> {
    const request: StripePaymentIntentRequest = {
      amount: params.amountCents,
      currency: params.currency.toLowerCase(),
      customer: `cus_${params.userId}`,
      confirm: true,
      automatic_payment_methods: {
        enabled: true,
        allow_redirects: 'never',
      },
    };

    const response: StripePaymentIntentResponse = {
      id: stripeId('pi'),
      object: 'payment_intent',
      amount: request.amount,
      currency: request.currency,
      status: 'succeeded',
      customer: request.customer,
      created: Math.floor(Date.now() / 1000),
      charges: {
        object: 'list',
        data: [
          {
            id: stripeId('ch'),
            amount: request.amount,
            currency: request.currency,
            status: 'succeeded',
            paid: true,
          },
        ],
      },
    };

    return { providerTransactionId: response.id, status: 'success' };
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
