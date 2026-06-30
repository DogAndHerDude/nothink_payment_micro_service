import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { DatabaseModule } from '../database/database.module';
import { SubscriptionsRepository } from './subscriptions.repository';
import { SubscriptionsService } from './subscriptions.service';
import { SubscriptionsController } from './subscriptions.controller';
import { SubscriptionsConsumer, SUBSCRIPTIONS_QUEUE } from './subscriptions.consumer';
import { ProvidersModule } from '../providers/providers.module';
import { AuthModule } from '../auth/auth.module';
import { PaymentsModule } from '../payments/payments.module';

@Module({
  imports: [
    DatabaseModule,
    ProvidersModule,
    AuthModule,
    PaymentsModule,
    BullModule.registerQueue({
      name: SUBSCRIPTIONS_QUEUE,
      defaultJobOptions: {
        attempts: 5,
        removeOnFail: false,
        backoff: { type: 'exponential', delay: 1000 },
      },
    }),
  ],
  providers: [SubscriptionsRepository, SubscriptionsService, SubscriptionsConsumer],
  controllers: [SubscriptionsController],
})
export class SubscriptionsModule {}
