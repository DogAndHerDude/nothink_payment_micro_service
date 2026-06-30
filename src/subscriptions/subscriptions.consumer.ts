import { OnWorkerEvent, Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { SubscriptionsRepository } from './subscriptions.repository';
import type { Subscription, UpdateSubscriptionJobData } from './subscription.types';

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
    const { id, ...updates } = job.data;

    this.logger.info({ subscriptionId: id, updates }, 'Processing subscription update');

    const subscription = await this.subscriptionsRepository.update(id, updates);

    if (!subscription) {
      this.logger.warn({ subscriptionId: id }, 'Subscription not found');
      throw new Error(`Subscription ${id} not found`);
    }

    this.logger.info(
      { subscriptionId: id, status: subscription.status },
      'Subscription updated',
    );

    return subscription;
  }

  @OnWorkerEvent('failed')
  onFailed(job: Job<UpdateSubscriptionJobData>, error: Error) {
    this.logger.error(
      {
        subscriptionId: job.data.id,
        attempt: job.attemptsMade,
        maxAttempts: job.opts.attempts,
        reason: error.message,
      },
      'Subscription update job failed',
    );
  }
}
