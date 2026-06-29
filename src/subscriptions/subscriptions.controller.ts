import { Body, Controller, Post, Res, UseGuards } from '@nestjs/common';
import type { Response } from 'express';
import { JwtCookieGuard } from '../auth/auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import type { User } from '../users/user.types';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { SubscriptionsService } from './subscriptions.service';

@Controller('subscriptions')
@UseGuards(JwtCookieGuard)
export class SubscriptionsController {
  constructor(private readonly subscriptionsService: SubscriptionsService) {}

  @Post()
  async create(
    @Body() dto: CreateSubscriptionDto,
    @CurrentUser() user: User,
    @Res() res: Response,
  ) {
    const { subscription, payment, created } = await this.subscriptionsService.create(
      dto,
      user.id,
    );
    res.status(created ? 201 : 200).json({ subscription, payment });
  }
}
