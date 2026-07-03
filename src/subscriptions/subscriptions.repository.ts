import { Inject, Injectable } from '@nestjs/common';
import type { Pool } from 'pg';
import { PG_POOL } from '../database/database.module';
import type { Subscription } from './subscription.types';
import { SubscriptionStatus } from './subscription.types';
import {
  findById,
  findByExternalId,
  save,
  update,
} from './gen/subscriptions.queries';

type CreateSubscriptionData = {
  user_id: number;
  external_id: string;
  subscription_type: string;
  length_days: number;
  start_date: string;
  end_date: string;
  status?: SubscriptionStatus;
};

@Injectable()
export class SubscriptionsRepository {
  constructor(@Inject(PG_POOL) private readonly pool: Pool) {}

  async findById(id: number): Promise<Subscription | null> {
    const [subscription] = await findById.run({ id }, this.pool);

    return (subscription as Subscription) ?? null;
  }

  async findByExternalId(externalId: string): Promise<Subscription | null> {
    const [subscription] = await findByExternalId.run(
      { externalId },
      this.pool,
    );

    return (subscription as Subscription) ?? null;
  }

  async save(data: CreateSubscriptionData): Promise<Subscription> {
    const [subscription] = await save.run(
      {
        userId: data.user_id,
        externalId: data.external_id,
        subscriptionType: data.subscription_type,
        lengthDays: data.length_days,
        startDate: data.start_date,
        endDate: data.end_date,
        status: data.status ?? SubscriptionStatus.ACTIVE,
      },
      this.pool,
    );

    return subscription as Subscription;
  }

  async update(
    externalId: string,
    data: {
      subscriptionType?: string;
      lengthDays?: number;
      startDate?: string;
      endDate?: string;
      cancelledAt?: string;
      status?: SubscriptionStatus;
    },
  ): Promise<Subscription | null> {
    const [subscription] = await update.run(
      {
        externalId,
        subscriptionType: data.subscriptionType ?? null,
        lengthDays: data.lengthDays ?? null,
        startDate: data.startDate ?? null,
        endDate: data.endDate ?? null,
        cancelledAt: data.cancelledAt ?? null,
        status: data.status ?? null,
      },
      this.pool,
    );

    return (subscription as Subscription) ?? null;
  }
}
