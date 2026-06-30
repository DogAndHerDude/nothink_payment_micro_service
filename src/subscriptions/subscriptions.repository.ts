import { Inject, Injectable } from '@nestjs/common';
import type { Pool } from 'pg';
import { PG_POOL } from '../database/database.module';
import type { Subscription } from './subscription.types';
import { SubscriptionStatus } from './subscription.types';
import { findById, save, update } from './gen/subscriptions.queries';

type CreateSubscriptionData = {
  user_id: number;
  subscription_type: string;
  length_days: number;
  renew_date: string;
  status?: SubscriptionStatus;
};

@Injectable()
export class SubscriptionsRepository {
  constructor(@Inject(PG_POOL) private readonly pool: Pool) {}

  async findById(id: number): Promise<Subscription | null> {
    const [subscription] = await findById.run({ id }, this.pool);
    return (subscription as Subscription) ?? null;
  }

  async save(data: CreateSubscriptionData): Promise<Subscription> {
    const [subscription] = await save.run(
      {
        userId: data.user_id,
        subscriptionType: data.subscription_type,
        lengthDays: data.length_days,
        renewDate: data.renew_date,
        status: data.status ?? SubscriptionStatus.ACTIVE,
      },
      this.pool,
    );
    return subscription as Subscription;
  }

  async update(
    id: number,
    data: {
      subscriptionType?: string;
      lengthDays?: number;
      renewDate?: string;
      status?: SubscriptionStatus;
    },
  ): Promise<Subscription | null> {
    const [subscription] = await update.run(
      {
        id,
        subscriptionType: data.subscriptionType ?? null,
        lengthDays: data.lengthDays ?? null,
        renewDate: data.renewDate ?? null,
        status: data.status ?? null,
      },
      this.pool,
    );
    return (subscription as Subscription) ?? null;
  }
}
