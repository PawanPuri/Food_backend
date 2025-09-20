import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type DeliveryPartnerDocument = DeliveryPartner & Document;

@Schema({ timestamps: true })
export class DeliveryPartner {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, unique: true })
  phone: string;

  @Prop()
  vehicleDetails: string;

  @Prop({
    type: { lat: Number, lng: Number },
    required: true,
  })
  location: {
    lat: number;
    lng: number;
  };

  @Prop({ default: true })
  availability: boolean;
}

export const DeliveryPartnerSchema = SchemaFactory.createForClass(DeliveryPartner);
