import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { SubscriptionsRepository } from './subscriptions.repository';
import type { Subscription } from './subscription.types';
import type { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { PaymentsService } from '../payments/payments.service';
import type { Payment } from '../payments/payment.types';
import {
  PAYMENT_PROVIDERS,
  type IPaymentProvider,
} from '../providers/payment-provider.interface';

@Injectable()
export class SubscriptionsService {
  constructor(
    private readonly subscriptionsRepository: SubscriptionsRepository,
    private readonly paymentsService: PaymentsService,
    @Inject(PAYMENT_PROVIDERS)
    private readonly providers: Map<string, IPaymentProvider>,
  ) {}

  async create(
    dto: CreateSubscriptionDto,
    userId: number,
  ): Promise<{ subscription: Subscription; payment: Payment; created: boolean }> {
    const existingPayment = await this.paymentsService.findByKey(userId, dto.idempotencyKey);
    if (existingPayment?.subscription_id != null) {
      const subscription = await this.subscriptionsRepository.findById(
        existingPayment.subscription_id,
      );
      return { subscription: subscription!, payment: existingPayment, created: false };
    }

    const provider = this.providers.get(dto.provider);
    if (!provider) throw new BadRequestException('Unknown provider');

    await provider.createSubscription({
      amountCents: dto.amountCents,
      currency: dto.currency,
      userId,
      subscriptionType: dto.subscriptionType,
      lengthDays: dto.lengthDays,
    });

    const renewDate = new Date();
    renewDate.setDate(renewDate.getDate() + dto.lengthDays);

    const subscription = await this.subscriptionsRepository.save({
      user_id: userId,
      subscription_type: dto.subscriptionType,
      length_days: dto.lengthDays,
      renew_date: renewDate.toISOString().split('T')[0],
    });

    const payment = await this.paymentsService.createRecord({
      idempotency_key: dto.idempotencyKey,
      amount_cents: dto.amountCents,
      currency: dto.currency,
      provider: dto.provider,
      user_id: userId,
      subscription_id: subscription.id,
    });

    return { subscription, payment, created: true };
  }
}
