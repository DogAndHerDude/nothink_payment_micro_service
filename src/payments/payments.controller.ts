import { Controller, UseGuards } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { GrpcAuthGuard } from '../auth/auth.guard';
import { CurrentUserId } from '../auth/current-user.decorator';
import { PaymentsService } from './payments.service';
import type { CreatePaymentRequest } from './payment.types';
import { Currency } from './payment.types';

@Controller()
@UseGuards(GrpcAuthGuard)
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @GrpcMethod('PaymentsService', 'CreatePayment')
  async createPayment(data: CreatePaymentRequest, @CurrentUserId() userId: number) {
    const { data: payment } = await this.paymentsService.createOneTime(
      {
        idempotencyKey: data.idempotency_key,
        provider: data.provider,
        amountCents: data.amount_cents,
        currency: data.currency as Currency,
      },
      userId,
    );
    return payment;
  }
}
