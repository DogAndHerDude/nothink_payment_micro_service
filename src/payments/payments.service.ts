import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import type { Payment } from './payment.types';
import { Currency } from './payment.types';
import { PaymentsRepository } from './payments.repository';
import type { CreatePaymentDto } from './dto/create-payment.dto';
import {
  PAYMENT_PROVIDERS,
  type IPaymentProvider,
} from '../providers/payment-provider.interface';

type CreateRecordParams = {
  idempotency_key: string;
  amount_cents: number;
  currency: Currency;
  provider: string;
  user_id: number;
  subscription_id: number | null;
};

@Injectable()
export class PaymentsService {
  constructor(
    private readonly paymentsRepository: PaymentsRepository,
    @Inject(PAYMENT_PROVIDERS)
    private readonly providers: Map<string, IPaymentProvider>,
  ) {}

  findByKey(userId: number, idempotencyKey: string): Promise<Payment | null> {
    return this.paymentsRepository.findByKey(userId, idempotencyKey);
  }

  createRecord(params: CreateRecordParams): Promise<Payment> {
    return this.paymentsRepository.save(params);
  }

  async createOneTime(
    dto: CreatePaymentDto,
    userId: number,
  ): Promise<{ data: Payment; created: boolean }> {
    const existing = await this.paymentsRepository.findByKey(userId, dto.idempotencyKey);
    if (existing) return { data: existing, created: false };

    const provider = this.providers.get(dto.provider);
    if (!provider) throw new BadRequestException('Unknown provider');

    await provider.charge({
      amountCents: dto.amountCents,
      currency: dto.currency,
      userId,
    });

    const payment = await this.paymentsRepository.save({
      idempotency_key: dto.idempotencyKey,
      amount_cents: dto.amountCents,
      currency: dto.currency,
      provider: dto.provider,
      user_id: userId,
      subscription_id: null,
    });

    return { data: payment, created: true };
  }
}
