import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { GrpcAuthGuard } from './auth.guard';

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET ?? 'dev-secret',
    }),
  ],
  providers: [GrpcAuthGuard],
  exports: [GrpcAuthGuard, JwtModule],
})
export class AuthModule {}
