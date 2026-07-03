import { Inject, Injectable } from '@nestjs/common';
import type { Pool } from 'pg';
import { PG_POOL } from '../database/database.module';
import type { Payment } from './payment.types';
import { Currency, PaymentStatus } from './payment.types';
import { findByKey, findByExternalId, save, update } from './gen/payments.queries';

type CreatePaymentData = {
  idempotency_key: string;
  external_id: string;
  amount_cents: number;
  currency: Currency;
  provider: string;
  user_id: number;
  subscription_id: number | null;
  status?: PaymentStatus;
};

@Injectable()
export class PaymentsRepository {
  constructor(@Inject(PG_POOL) private readonly pool: Pool) {}

  async findByKey(
    userId: number,
    idempotencyKey: string,
  ): Promise<Payment | null> {
    const [payment] = await findByKey.run({ userId, idempotencyKey }, this.pool);
    return (payment as Payment) ?? null;
  }

  async findByExternalId(externalId: string): Promise<Payment | null> {
    const [payment] = await findByExternalId.run({ externalId }, this.pool);
    return (payment as Payment) ?? null;
  }

  async save(data: CreatePaymentData): Promise<Payment> {
    const [payment] = await save.run(
      {
        userId: data.user_id,
        subscriptionId: data.subscription_id,
        idempotencyKey: data.idempotency_key,
        externalId: data.external_id,
        amountCents: data.amount_cents,
        currency: data.currency,
        provider: data.provider,
        status: data.status ?? PaymentStatus.COMPLETED,
      },
      this.pool,
    );
    return payment as Payment;
  }

  async update(
    externalId: string,
    data: { status?: PaymentStatus },
  ): Promise<Payment | null> {
    const [payment] = await update.run(
      {
        externalId,
        status: data.status ?? null,
      },
      this.pool,
    );
    return (payment as Payment) ?? null;
  }
}
