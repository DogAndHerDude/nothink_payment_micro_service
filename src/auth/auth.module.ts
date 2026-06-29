import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { UsersModule } from '../users/users.module';
import { JwtCookieGuard } from './auth.guard';

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET ?? 'dev-secret',
      signOptions: { expiresIn: '1d' },
    }),
    UsersModule,
  ],
  providers: [JwtCookieGuard],
  exports: [JwtCookieGuard, JwtModule, UsersModule],
})
export class AuthModule {}
