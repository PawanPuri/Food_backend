import { Body, Controller, Delete, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import { JwtAuthGuard } from 'src/auth/common/guard/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('reviews')
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Post()
  async createReview(
    @Body()
    body: {
      userId: string;
      restaurantId: string;
      orderId: string;
      rating: number;
      comment?: string;
    },
  ) {
    return this.reviewsService.createReview(body);
  }

  @Get('restaurant/:id')
  async getReviewsByRestaurant(@Param('id') restaurantId: string) {
    return this.reviewsService.getReviewsByRestaurant(restaurantId);
  }

  @Get('user/:id')
  async getReviewsByUser(@Param('id') userId: string) {
    return this.reviewsService.getReviewsByUser(userId);
  }

  @Delete(':id')
  async deleteReview(@Param('id') id: string) {
    return this.reviewsService.deleteReview(id);
  }
}
