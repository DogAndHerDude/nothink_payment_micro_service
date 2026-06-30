import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { LoggerModule } from 'nestjs-pino';
import { randomUUID } from 'crypto';
import type { IncomingMessage, ServerResponse } from 'http';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ProvidersModule } from './providers/providers.module';
import { PaymentsModule } from './payments/payments.module';
import { SubscriptionsModule } from './subscriptions/subscriptions.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    LoggerModule.forRoot({
      pinoHttp: {
        genReqId: (req: IncomingMessage, res: ServerResponse) => {
          const header = req.headers['x-trace-id'];
          const traceId =
            (Array.isArray(header) ? header[0] : header) ?? randomUUID();
          res.setHeader('x-trace-id', traceId);
          return traceId;
        },
        transport:
          process.env.NODE_ENV !== 'production'
            ? { target: 'pino-pretty', options: { singleLine: false } }
            : undefined,
      },
    }),
    UsersModule,
    AuthModule,
    ProvidersModule,
    PaymentsModule,
    SubscriptionsModule,
  ],
})
export class AppModule {}
