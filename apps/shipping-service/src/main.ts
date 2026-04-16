import { NestFactory } from '@nestjs/core';
import { ShippingServiceModule } from './shipping-service.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    ShippingServiceModule,
    {
      transport: Transport.KAFKA,
      options: {
        client: {
          clientId: 'shipping-service',
          brokers: ['localhost:9092'],
        },
        consumer: {
          groupId: 'shipping-consumer-group',
        },
      },
    },
  );

  await app.listen();
  console.log(
    'Shipping Service (Consumer) đang lắng nghe Kafka (EN: listening to Kafka)',
  );
}
bootstrap();
