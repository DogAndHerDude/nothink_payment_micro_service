import { IsEnum, IsInt, IsNotEmpty, IsString, Min } from 'class-validator';
import { Currency } from '../payment.types';

export class CreatePaymentDto {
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
}
