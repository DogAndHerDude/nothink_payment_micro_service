import { Module } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module';
import { SubscriptionsRepository } from './subscriptions.repository';
import { SubscriptionsService } from './subscriptions.service';
import { SubscriptionsController } from './subscriptions.controller';
import { ProvidersModule } from '../providers/providers.module';
import { AuthModule } from '../auth/auth.module';
import { PaymentsModule } from '../payments/payments.module';

@Module({
  imports: [DatabaseModule, ProvidersModule, AuthModule, PaymentsModule],
  providers: [SubscriptionsRepository, SubscriptionsService],
  controllers: [SubscriptionsController],
})
export class SubscriptionsModule {}
