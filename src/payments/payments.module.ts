import { Module } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module';
import { PaymentsRepository } from './payments.repository';
import { PaymentsService } from './payments.service';
import { PaymentsController } from './payments.controller';
import { ProvidersModule } from '../providers/providers.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [DatabaseModule, ProvidersModule, AuthModule],
  providers: [PaymentsRepository, PaymentsService],
  controllers: [PaymentsController],
  exports: [PaymentsService],
})
export class PaymentsModule {}
