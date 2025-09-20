import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type RestaurantDocument = Restaurant & Document;

@Schema({ timestamps: true })
export class Restaurant {
  @Prop({ required: true })
  name: string;

  @Prop()
  description: string;

  @Prop()
  logo: string;

  @Prop({ required: true })
  address: string;

  @Prop({ type: { lat: Number, lng: Number }, required: true })
  location: {
    lat: number;
    lng: number;
  };

  @Prop({ default: 0 })
  rating: number;

  @Prop({ default: true })
  isOpen: boolean;
}

export const RestaurantSchema = SchemaFactory.createForClass(Restaurant);
