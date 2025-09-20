import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type OrderItemDocument = OrderItem & Document;

@Schema({ timestamps: true })
export class OrderItem {
  @Prop({ type: Types.ObjectId, ref: 'Order', required: true })
  orderId: Types.ObjectId; 

  @Prop({ type: Types.ObjectId, ref: 'Menu', required: true })
  menuItemId: Types.ObjectId; 

  @Prop({ required: true })
  quantity: number;

  @Prop({ required: true })
  price: number; // Price of that item at the time of order
}

export const OrderItemSchema = SchemaFactory.createForClass(OrderItem);
