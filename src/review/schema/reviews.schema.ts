import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ReviewDocument = Review & Document;

@Schema({ timestamps: true })
export class Review {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId; // User who gave the review

  @Prop({ type: Types.ObjectId, ref: 'Restaurant', required: true })
  restaurantId: Types.ObjectId; // Restaurant being reviewed

  @Prop({ type: Types.ObjectId, ref: 'Order', required: true })
  orderId: Types.ObjectId; // Order related to review

  @Prop({ required: true, min: 1, max: 5 })
  rating: number; // Rating from 1 to 5

  @Prop()
  comment: string; // Optional comment
}

export const ReviewSchema = SchemaFactory.createForClass(Review);
