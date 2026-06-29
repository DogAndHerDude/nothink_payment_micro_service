import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { User } from '../users/user.types';

export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): User =>
    ctx.switchToHttp().getRequest().user,
);
