import { IsEnum, IsInt, IsNotEmpty, IsString, Min } from 'class-validator';
import { Currency } from '../../payments/payment.types';

export class CreateSubscriptionDto {
  @IsString()
  @IsNotEmpty()
  idempotencyKey: string;

  @IsString()
  @IsNotEmpty()
  provider: string;

  @IsInt()
  @Min(1)
  amountCents: number;

  @IsEnum(Currency)
  currency: Currency;

  @IsString()
  @IsNotEmpty()
  subscriptionType: string;

  @IsInt()
  @Min(1)
  lengthDays: number;
}
