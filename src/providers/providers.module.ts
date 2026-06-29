import { Module } from '@nestjs/common';
import {
  IPaymentProvider,
  PAYMENT_PROVIDERS,
} from './payment-provider.interface';
import { StripeStubProvider } from './stripe-stub.provider';
import { PaypalStubProvider } from './paypal-stub.provider';

@Module({
  providers: [
    StripeStubProvider,
    PaypalStubProvider,
    {
      provide: PAYMENT_PROVIDERS,
      useFactory: (
        stripe: StripeStubProvider,
        paypal: PaypalStubProvider,
      ): Map<string, IPaymentProvider> => {
        const map = new Map<string, IPaymentProvider>();

        map.set('stripe', stripe);
        map.set('paypal', paypal);

        return map;
      },
      inject: [StripeStubProvider, PaypalStubProvider],
    },
  ],
  exports: [PAYMENT_PROVIDERS],
})
export class ProvidersModule {}
