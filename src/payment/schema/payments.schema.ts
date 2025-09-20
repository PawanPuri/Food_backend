import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type PaymentDocument = Payment & Document;

@Schema({ timestamps: true })
export class Payment {
  @Prop({ type: Types.ObjectId, ref: 'Order', required: true })
  orderId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ required: true })
  amount: number;

  @Prop({
    enum: ['card', 'upi', 'wallet', 'cod'], 
    required: true,
  })
  method: string;

  @Prop({
    enum: ['success', 'failed', 'pending'],
    default: 'pending',
  })
  status: string;
}

export const PaymentSchema = SchemaFactory.createForClass(Payment);
