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

type PayPalOrderRequest = {
  intent: 'CAPTURE';
  purchase_units: Array<{
    reference_id: string;
    amount: { currency_code: string; value: string };
  }>;
};

type PayPalCaptureResponse = {
  id: string;
  status: 'COMPLETED' | 'APPROVED' | 'CREATED' | 'PAYER_ACTION_REQUIRED';
  purchase_units: Array<{
    reference_id: string;
    payments: {
      captures: Array<{
        id: string;
        status: 'COMPLETED' | 'DECLINED' | 'PARTIALLY_REFUNDED';
        amount: { currency_code: string; value: string };
        final_capture: boolean;
        create_time: string;
        update_time: string;
      }>;
    };
  }>;
};

type PayPalSubscriptionRequest = {
  plan_id: string;
  quantity: '1';
  subscriber: {
    email_address: string;
  };
  application_context: {
    shipping_preference: 'NO_SHIPPING';
  };
};

type PayPalSubscriptionResponse = {
  id: string;
  status: 'ACTIVE' | 'SUSPENDED' | 'CANCELLED' | 'EXPIRED' | 'APPROVAL_PENDING';
  plan_id: string;
  start_time: string;
  quantity: '1';
  subscriber: {
    email_address: string;
  };
  billing_info: {
    outstanding_balance: { currency_code: string; value: string };
    cycle_executions: Array<{
      tenure_type: 'REGULAR' | 'TRIAL';
      sequence: number;
      cycles_completed: number;
    }>;
    last_payment: {
      amount: { currency_code: string; value: string };
      time: string;
      capture_id: string;
    };
    next_billing_time: string;
    failed_payments_count: number;
  };
  create_time: string;
  update_time: string;
};

function paypalSubId(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const rand = Array.from({ length: 13 }, () =>
    chars[Math.floor(Math.random() * chars.length)],
  ).join('');
  return `I-${rand}`;
}

function paypalCaptureId(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  return Array.from({ length: 17 }, () =>
    chars[Math.floor(Math.random() * chars.length)],
  ).join('');
}

@Injectable()
export class PaypalStubProvider implements IPaymentProvider {
  async charge(params: ChargeParams): Promise<ChargeResult> {
    const now = new Date().toISOString();

    const request: PayPalOrderRequest = {
      intent: 'CAPTURE',
      purchase_units: [
        {
          reference_id: `user_${params.userId}`,
          amount: {
            currency_code: params.currency,
            value: (params.amountCents / 100).toFixed(2),
          },
        },
      ],
    };

    const response: PayPalCaptureResponse = {
      id: paypalCaptureId(),
      status: 'COMPLETED',
      purchase_units: [
        {
          reference_id: request.purchase_units[0].reference_id,
          payments: {
            captures: [
              {
                id: paypalCaptureId(),
                status: 'COMPLETED',
                amount: request.purchase_units[0].amount,
                final_capture: true,
                create_time: now,
                update_time: now,
              },
            ],
          },
        },
      ],
    };

    return {
      providerTransactionId: response.purchase_units[0].payments.captures[0].id,
      status: 'success',
    };
  }

  async createSubscription(params: SubscriptionParams): Promise<SubscriptionResult> {
    const now = new Date().toISOString();
    const nextBilling = new Date(
      Date.now() + params.lengthDays * 86400 * 1000,
    ).toISOString();

    const request: PayPalSubscriptionRequest = {
      plan_id: `P-${params.subscriptionType.toUpperCase().replace(/\s+/g, '_')}`,
      quantity: '1',
      subscriber: {
        email_address: `user_${params.userId}@stub.local`,
      },
      application_context: {
        shipping_preference: 'NO_SHIPPING',
      },
    };

    const captureId = paypalCaptureId();

    const response: PayPalSubscriptionResponse = {
      id: paypalSubId(),
      status: 'ACTIVE',
      plan_id: request.plan_id,
      start_time: now,
      quantity: '1',
      subscriber: {
        email_address: request.subscriber.email_address,
      },
      billing_info: {
        outstanding_balance: {
          currency_code: params.currency,
          value: '0.00',
        },
        cycle_executions: [
          {
            tenure_type: 'REGULAR',
            sequence: 1,
            cycles_completed: 1,
          },
        ],
        last_payment: {
          amount: {
            currency_code: params.currency,
            value: (params.amountCents / 100).toFixed(2),
          },
          time: now,
          capture_id: captureId,
        },
        next_billing_time: nextBilling,
        failed_payments_count: 0,
      },
      create_time: now,
      update_time: now,
    };

    return {
      providerSubscriptionId: response.id,
      providerTransactionId: response.billing_info.last_payment.capture_id,
      status: 'success',
    };
  }

  async modifySubscription(_params: ModifySubscriptionParams): Promise<ModifySubscriptionResult> {
    return { providerTransactionId: paypalCaptureId(), status: 'success' };
  }

  async cancelSubscription(_params: CancelSubscriptionParams): Promise<void> {}
}
