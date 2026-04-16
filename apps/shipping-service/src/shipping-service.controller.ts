import { Controller } from '@nestjs/common';
import { EventPattern } from '@nestjs/microservices';

@Controller()
export class ShippingServiceController {
  @EventPattern('payment-events')
  handlePaymentCompleted(payload: {
    eventType: string;
    orderId: string;
    amount: number;
    paidAt: Date;
  }) {
    if (payload.eventType === 'PAYMENT_COMPLETED') {
      console.log(
        `[Shipping] Processing shipment for order ${payload.orderId}`,
      );
    }
  }
}
