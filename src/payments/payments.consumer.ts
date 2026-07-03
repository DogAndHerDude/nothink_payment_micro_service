import { OnWorkerEvent, Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { PaymentsRepository } from './payments.repository';
import type { Payment, UpdatePaymentJobData } from './payment.types';

export const PAYMENTS_QUEUE = 'payments';

@Processor(PAYMENTS_QUEUE)
export class PaymentsConsumer extends WorkerHost {
  constructor(
    private readonly paymentsRepository: PaymentsRepository,
    @InjectPinoLogger(PaymentsConsumer.name)
    private readonly logger: PinoLogger,
  ) {
    super();
  }

  async process(job: Job<UpdatePaymentJobData>): Promise<Payment> {
    const { externalId, ...updates } = job.data;

    this.logger.info({ externalId, updates }, 'Processing payment update');

    const payment = await this.paymentsRepository.update(externalId, updates);

    if (!payment) {
      this.logger.warn({ externalId }, 'Payment not found');
      throw new Error(`Payment with external_id ${externalId} not found`);
    }

    this.logger.info(
      { externalId, paymentId: payment.id, status: payment.status },
      'Payment updated',
    );

    return payment;
  }

  @OnWorkerEvent('failed')
  onFailed(job: Job<UpdatePaymentJobData>, error: Error) {
    this.logger.error(
      {
        externalId: job.data.externalId,
        attempt: job.attemptsMade,
        maxAttempts: job.opts.attempts,
        reason: error.message,
      },
      'Payment update job failed',
    );
  }
}
