import { Inject, Injectable, Logger } from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';

@Injectable()
export class PaymentService {
  private readonly logger = new Logger(PaymentService.name);
  constructor(
    @Inject('KAFKA_PAYMENT_CLIENT')
    private readonly kafkaClient: ClientKafka,
  ) {}

  async onModuleInit() {
    await this.kafkaClient.connect();
    this.logger.log('Kafka client connected');
  }

  createPayment(dto: { orderId: string; amount: number; method: string }) {
    this.kafkaClient.emit('payment-events', {
      eventType: 'PAYMENT_COMPLETED',
      orderId: dto.orderId,
      amount: dto.amount,
      paidAt: new Date(),
    });
  }
}
