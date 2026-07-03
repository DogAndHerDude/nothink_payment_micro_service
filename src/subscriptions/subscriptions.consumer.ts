import { OnWorkerEvent, Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { SubscriptionsRepository } from './subscriptions.repository';
import type {
  Subscription,
  UpdateSubscriptionJobData,
} from './subscription.types';

export const SUBSCRIPTIONS_QUEUE = 'subscriptions';

@Processor(SUBSCRIPTIONS_QUEUE)
export class SubscriptionsConsumer extends WorkerHost {
  constructor(
    private readonly subscriptionsRepository: SubscriptionsRepository,
    @InjectPinoLogger(SubscriptionsConsumer.name)
    private readonly logger: PinoLogger,
  ) {
    super();
  }

  async process(job: Job<UpdateSubscriptionJobData>): Promise<Subscription> {
    const { externalId, ...updates } = job.data;

    this.logger.info({ externalId, updates }, 'Processing subscription update');

    const subscription = await this.subscriptionsRepository.update(
      externalId,
      updates,
    );

    if (!subscription) {
      this.logger.warn({ externalId }, 'Subscription not found');

      throw new Error(`Subscription with external_id ${externalId} not found`);
    }

    this.logger.info(
      {
        externalId,
        subscriptionId: subscription.id,
        status: subscription.status,
      },
      'Subscription updated',
    );

    return subscription;
  }

  @OnWorkerEvent('failed')
  onFailed(job: Job<UpdateSubscriptionJobData>, error: Error) {
    this.logger.error(
      {
        externalId: job.data.externalId,
        attempt: job.attemptsMade,
        maxAttempts: job.opts.attempts,
        reason: error.message,
      },
      'Subscription update job failed',
    );
  }
}
