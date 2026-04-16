import { Body, Controller, Post } from '@nestjs/common';
import { PaymentService } from './payment.service';

@Controller('payments')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}
  @Post()
  payment(
    @Body()
    dto: {
      orderId: string;
      amount: number;
      method: string;
    },
  ) {
    this.paymentService.createPayment(dto);
    return {
      message: 'Payment successful',
    };
  }
}
