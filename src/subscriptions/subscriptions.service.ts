import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { SubscriptionsRepository } from './subscriptions.repository';
import type { Subscription } from './subscription.types';
import { SubscriptionStatus } from './subscription.types';
import { PaymentsService } from '../payments/payments.service';
import type { Payment } from '../payments/payment.types';
import { Currency } from '../payments/payment.types';
import {
  PAYMENT_PROVIDERS,
  type IPaymentProvider,
} from '../providers/payment-provider.interface';

type CreateSubscriptionDto = {
  idempotencyKey: string;
  provider: string;
  amountCents: number;
  currency: string;
  subscriptionType: string;
  lengthDays: number;
};

type ModifySubscriptionDto = {
  externalId: string;
  idempotencyKey: string;
  provider: string;
  subscriptionType: string;
  lengthDays: number;
  amountCents: number;
  currency: string;
};

@Injectable()
export class SubscriptionsService {
  constructor(
    private readonly subscriptionsRepository: SubscriptionsRepository,
    private readonly paymentsService: PaymentsService,
    @Inject(PAYMENT_PROVIDERS)
    private readonly providers: Map<string, IPaymentProvider>,
    @InjectPinoLogger(SubscriptionsService.name)
    private readonly logger: PinoLogger,
  ) {}

  async create(
    dto: CreateSubscriptionDto,
    userId: number,
  ): Promise<{
    subscription: Subscription;
    payment: Payment;
    created: boolean;
  }> {
    const existingPayment = await this.paymentsService.findByKey(
      userId,
      dto.idempotencyKey,
    );
    if (existingPayment?.subscription_id) {
      const subscription = await this.subscriptionsRepository.findById(
        existingPayment.subscription_id,
      );

      this.logger.info(
        {
          userId,
          idempotencyKey: dto.idempotencyKey,
          subscriptionId: subscription!.id,
        },
        'Idempotent replay — returning existing subscription',
      );

      return {
        subscription: subscription!,
        payment: existingPayment,
        created: false,
      };
    }

    const provider = this.providers.get(dto.provider);

    if (!provider) throw new BadRequestException('Unknown provider');

    this.logger.info(
      {
        userId,
        provider: dto.provider,
        subscriptionType: dto.subscriptionType,
        lengthDays: dto.lengthDays,
        amountCents: dto.amountCents,
        currency: dto.currency,
      },
      'Creating subscription via provider',
    );

    const { providerSubscriptionId, providerTransactionId } = await provider.createSubscription({
      amountCents: dto.amountCents,
      currency: dto.currency,
      userId,
      subscriptionType: dto.subscriptionType,
      lengthDays: dto.lengthDays,
    });

    const startDate = new Date();
    const endDate = new Date();

    endDate.setDate(endDate.getDate() + dto.lengthDays);

    const subscription = await this.subscriptionsRepository.save({
      user_id: userId,
      external_id: providerSubscriptionId,
      subscription_type: dto.subscriptionType,
      length_days: dto.lengthDays,
      start_date: startDate.toISOString().split('T')[0],
      end_date: endDate.toISOString().split('T')[0],
    });

    const payment = await this.paymentsService.createRecord({
      idempotency_key: dto.idempotencyKey,
      external_id: providerTransactionId,
      amount_cents: dto.amountCents,
      currency: dto.currency as Currency,
      provider: dto.provider,
      user_id: userId,
      subscription_id: subscription.id,
    });

    this.logger.info(
      {
        userId,
        subscriptionId: subscription.id,
        paymentId: payment.id,
        provider: payment.provider,
        status: subscription.status,
      },
      'Subscription and initial payment created',
    );

    return { subscription, payment, created: true };
  }

  async modify(
    dto: ModifySubscriptionDto,
    userId: number,
  ): Promise<{ subscription: Subscription; payment: Payment }> {
    const existingPayment = await this.paymentsService.findByKey(
      userId,
      dto.idempotencyKey,
    );
    if (existingPayment?.subscription_id) {
      const subscription = await this.subscriptionsRepository.findById(
        existingPayment.subscription_id,
      );

      this.logger.info(
        {
          userId,
          idempotencyKey: dto.idempotencyKey,
          subscriptionId: subscription!.id,
        },
        'Idempotent replay — returning existing subscription modification',
      );

      return { subscription: subscription!, payment: existingPayment };
    }

    const provider = this.providers.get(dto.provider);

    if (!provider) throw new BadRequestException('Unknown provider');

    this.logger.info(
      {
        userId,
        externalId: dto.externalId,
        provider: dto.provider,
        subscriptionType: dto.subscriptionType,
        lengthDays: dto.lengthDays,
        amountCents: dto.amountCents,
        currency: dto.currency,
      },
      'Modifying subscription via provider',
    );

    const { providerTransactionId } = await provider.modifySubscription({
      externalId: dto.externalId,
      subscriptionType: dto.subscriptionType,
      lengthDays: dto.lengthDays,
      amountCents: dto.amountCents,
      currency: dto.currency,
      userId,
    });

    const startDate = new Date();
    const endDate = new Date();

    endDate.setDate(endDate.getDate() + dto.lengthDays);

    const subscription = await this.subscriptionsRepository.update(dto.externalId, {
      subscriptionType: dto.subscriptionType,
      lengthDays: dto.lengthDays,
      startDate: startDate.toISOString().split('T')[0],
      endDate: endDate.toISOString().split('T')[0],
    });

    const payment = await this.paymentsService.createRecord({
      idempotency_key: dto.idempotencyKey,
      external_id: providerTransactionId,
      amount_cents: dto.amountCents,
      currency: dto.currency as Currency,
      provider: dto.provider,
      user_id: userId,
      subscription_id: subscription!.id,
    });

    this.logger.info(
      {
        userId,
        externalId: dto.externalId,
        subscriptionId: subscription!.id,
        paymentId: payment.id,
      },
      'Subscription modified',
    );

    return { subscription: subscription!, payment };
  }

  async cancel(
    externalId: string,
    providerKey: string,
    userId: number,
  ): Promise<Subscription> {
    const provider = this.providers.get(providerKey);

    if (!provider) throw new BadRequestException('Unknown provider');

    this.logger.info({ userId, externalId }, 'Cancelling subscription via provider');

    await provider.cancelSubscription({ externalId, userId });

    const subscription = await this.subscriptionsRepository.update(externalId, {
      status: SubscriptionStatus.CANCELLED,
      cancelledAt: new Date().toISOString(),
    });

    if (!subscription) throw new BadRequestException(`Subscription ${externalId} not found`);

    this.logger.info(
      { userId, externalId, subscriptionId: subscription.id },
      'Subscription cancelled',
    );

    return subscription;
  }
}
