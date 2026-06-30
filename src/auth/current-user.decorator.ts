import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Metadata } from '@grpc/grpc-js';

export const CurrentUserId = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): number => {
    const metadata = ctx.switchToRpc().getContext<Metadata>();
    return parseInt(metadata.get('x-user-id')[0] as string, 10);
  },
);
