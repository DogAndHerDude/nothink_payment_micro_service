import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { Logger } from 'nestjs-pino';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.GRPC,
      options: {
        package: 'payments',
        protoPath: join(__dirname, '../proto/payments.proto'),
        url: `0.0.0.0:${process.env.GRPC_PORT ?? 5000}`,
      },
    },
  );
  app.useLogger(app.get(Logger));
  await app.listen();
}
bootstrap();
