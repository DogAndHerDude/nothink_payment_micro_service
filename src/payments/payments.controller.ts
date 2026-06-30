import { Body, Controller, Post, Res, UseGuards } from '@nestjs/common';
import type { Response } from 'express';
import { JwtCookieGuard } from '../auth/auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import type { User } from '../users/user.types';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { PaymentsService } from './payments.service';

@Controller('payments')
@UseGuards(JwtCookieGuard)
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post()
  async create(
    @Body() dto: CreatePaymentDto,
    @CurrentUser() user: User,
    @Res() res: Response,
  ) {
    const { data, created } = await this.paymentsService.createOneTime(
      dto,
      user.id,
    );

    res.status(created ? 201 : 200).json(data);
  }
}
