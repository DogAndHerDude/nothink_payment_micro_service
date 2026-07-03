import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { DatabaseModule } from '../database/database.module';
import { PaymentsRepository } from './payments.repository';
import { PaymentsService } from './payments.service';
import { PaymentsController } from './payments.controller';
import { PaymentsConsumer, PAYMENTS_QUEUE } from './payments.consumer';
import { ProvidersModule } from '../providers/providers.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [
    DatabaseModule,
    ProvidersModule,
    AuthModule,
    BullModule.registerQueue({
      name: PAYMENTS_QUEUE,
      defaultJobOptions: {
        attempts: 5,
        removeOnFail: false,
        backoff: { type: 'exponential', delay: 1000 },
      },
    }),
  ],
  providers: [PaymentsRepository, PaymentsService, PaymentsConsumer],
  controllers: [PaymentsController],
  exports: [PaymentsService],
})
export class PaymentsModule {}
