import { Controller, UseGuards } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { GrpcAuthGuard } from '../auth/auth.guard';
import { CurrentUserId } from '../auth/current-user.decorator';
import { SubscriptionsService } from './subscriptions.service';
import type {
  CancelSubscriptionRequest,
  CreateSubscriptionRequest,
  ModifySubscriptionRequest,
} from './subscription.types';

@Controller()
@UseGuards(GrpcAuthGuard)
export class SubscriptionsController {
  constructor(private readonly subscriptionsService: SubscriptionsService) {}

  @GrpcMethod('SubscriptionsService', 'CreateSubscription')
  async createSubscription(
    data: CreateSubscriptionRequest,
    @CurrentUserId() userId: number,
  ) {
    const { subscription, payment } = await this.subscriptionsService.create(
      {
        idempotencyKey: data.idempotency_key,
        provider: data.provider,
        amountCents: data.amount_cents,
        currency: data.currency,
        subscriptionType: data.subscription_type,
        lengthDays: data.length_days,
      },
      userId,
    );

    return { subscription, payment };
  }

  @GrpcMethod('SubscriptionsService', 'ModifySubscription')
  async modifySubscription(
    data: ModifySubscriptionRequest,
    @CurrentUserId() userId: number,
  ) {
    const { subscription, payment } = await this.subscriptionsService.modify(
      {
        externalId: data.external_id,
        idempotencyKey: data.idempotency_key,
        provider: data.provider,
        subscriptionType: data.subscription_type,
        lengthDays: data.length_days,
        amountCents: data.amount_cents,
        currency: data.currency,
      },
      userId,
    );

    return { subscription, payment };
  }

  @GrpcMethod('SubscriptionsService', 'CancelSubscription')
  async cancelSubscription(
    data: CancelSubscriptionRequest,
    @CurrentUserId() userId: number,
  ) {
    return this.subscriptionsService.cancel(data.external_id, data.provider, userId);
  }
}
