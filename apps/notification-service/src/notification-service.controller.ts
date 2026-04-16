import { Controller } from '@nestjs/common';
import { EventPattern } from '@nestjs/microservices';

@Controller()
export class NotificationServiceController {
  @EventPattern('payment-events')
  handlePaymentCompleted(payload: {
    eventType: string;
    orderId: string;
    amount: number;
    paidAt: Date;
  }) {
    if (payload.eventType === 'PAYMENT_COMPLETED') {
      console.log(
        `[Notification] Sending payment confirmation for order ${payload.orderId}, amount: ${payload.amount}`,
      );
    }
  }
}
