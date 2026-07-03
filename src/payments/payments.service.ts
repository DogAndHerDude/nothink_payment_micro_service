import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import type { Payment } from './payment.types';
import { Currency } from './payment.types';
import { PaymentsRepository } from './payments.repository';
import {
  PAYMENT_PROVIDERS,
  type IPaymentProvider,
} from '../providers/payment-provider.interface';

type CreatePaymentDto = {
  idempotencyKey: string;
  provider: string;
  amountCents: number;
  currency: Currency;
};

type CreateRecordParams = {
  idempotency_key: string;
  external_id: string;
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
    @InjectPinoLogger(PaymentsService.name)
    private readonly logger: PinoLogger,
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
    const existing = await this.paymentsRepository.findByKey(
      userId,
      dto.idempotencyKey,
    );

    if (existing) {
      this.logger.info(
        { userId, idempotencyKey: dto.idempotencyKey, paymentId: existing.id },
        'Idempotent replay — returning existing payment',
      );
      return { data: existing, created: false };
    }

    const provider = this.providers.get(dto.provider);

    if (!provider) throw new BadRequestException('Unknown provider');

    this.logger.info(
      {
        userId,
        provider: dto.provider,
        amountCents: dto.amountCents,
        currency: dto.currency,
      },
      'Charging provider for one-time payment',
    );

    const { providerTransactionId } = await provider.charge({
      amountCents: dto.amountCents,
      currency: dto.currency,
      userId,
    });

    const payment = await this.paymentsRepository.save({
      idempotency_key: dto.idempotencyKey,
      external_id: providerTransactionId,
      amount_cents: dto.amountCents,
      currency: dto.currency,
      provider: dto.provider,
      user_id: userId,
      subscription_id: null,
    });

    this.logger.info(
      {
        userId,
        paymentId: payment.id,
        externalId: payment.external_id,
        provider: payment.provider,
        amountCents: payment.amount_cents,
        currency: payment.currency,
      },
      'One-time payment created',
    );

    return { data: payment, created: true };
  }
}
