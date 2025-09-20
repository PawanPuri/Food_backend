import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Review, ReviewDocument } from './schema/reviews.schema';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectModel(Review.name) private reviewModel: Model<ReviewDocument>,
  ) {}

  async createReview(data: {
    userId: string;
    restaurantId: string;
    orderId: string;
    rating: number;
    comment?: string;
  }): Promise<Review> {
    const review = new this.reviewModel({
      userId: new Types.ObjectId(data.userId),
      restaurantId: new Types.ObjectId(data.restaurantId),
      orderId: new Types.ObjectId(data.orderId),
      rating: data.rating,
      comment: data.comment,
    });
    return review.save();
  }

  async getReviewsByRestaurant(restaurantId: string): Promise<Review[]> {
    return this.reviewModel
      .find({ restaurantId: new Types.ObjectId(restaurantId) })
      .populate('userId', 'name')
      .populate('orderId', '_id')
      .exec();
  }

  async getReviewsByUser(userId: string): Promise<Review[]> {
    return this.reviewModel
      .find({ userId: new Types.ObjectId(userId) })
      .populate('restaurantId', 'name')
      .exec();
  }

  async deleteReview(id: string): Promise<Review> {
    const review = await this.reviewModel.findByIdAndDelete(id).exec();
    if (!review) throw new NotFoundException('Review not found');
    return review;
  }
}
