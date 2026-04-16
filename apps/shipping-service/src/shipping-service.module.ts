import { Module } from '@nestjs/common';
import { ShippingServiceController } from './shipping-service.controller';

@Module({
  imports: [],
  controllers: [ShippingServiceController],
})
export class ShippingServiceModule {}
