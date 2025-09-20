// app.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './auth/auth.module';
import { RestaurantsModule } from './restaurants/restaurants.module';
import { MenuModule } from './menu/menu.module';
import { OrdersModule } from './Orders/orders.module';
import { OrderItemsModule } from './orderItems/order-items.module';
import { DeliveryPartnersModule } from './deliveryPartner/delivery-partners.module';
import { PaymentsModule } from './payment/payments.module';
import { ReviewsModule } from './review/reviews.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        uri: configService.get<string>('DATABASE_URL'),
      }),

    }),
 AuthModule,
 RestaurantsModule,
 MenuModule,
 OrdersModule,
 OrderItemsModule,
 DeliveryPartnersModule,
 PaymentsModule,
 ReviewsModule
  ],
})
export class AppModule {}
