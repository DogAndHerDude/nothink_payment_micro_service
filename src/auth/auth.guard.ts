import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { JwtService } from '@nestjs/jwt';
import { Metadata } from '@grpc/grpc-js';
import type { JwtPayload } from './jwt-payload.interface';

@Injectable()
export class GrpcAuthGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}

  canActivate(context: ExecutionContext): boolean {
    const metadata = context.switchToRpc().getContext<Metadata>();
    const [token] = metadata.get('authorization');

    if (!token)
      throw new RpcException({ code: 16, message: 'Unauthenticated' });

    try {
      const payload = this.jwtService.verify<JwtPayload>(token as string);
      metadata.set('x-user-id', String(parseInt(payload.sub, 10)));
      return true;
    } catch {
      throw new RpcException({ code: 16, message: 'Unauthenticated' });
    }
  }
}
