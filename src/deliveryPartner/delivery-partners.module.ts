import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { DeliveryPartnersService } from './delivery-partners.service';
import { DeliveryPartnersController } from './delivery-partners.controller';
import { DeliveryPartner, DeliveryPartnerSchema } from './schema/delivery-partner.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: DeliveryPartner.name, schema: DeliveryPartnerSchema },
    ]),
  ],
  providers: [DeliveryPartnersService],
  controllers: [DeliveryPartnersController],
})
export class DeliveryPartnersModule {}
