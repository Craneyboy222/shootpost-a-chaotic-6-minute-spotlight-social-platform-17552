import { Review } from '../models';
import { ErrorHandler, logger } from '../utils';

export class ReviewService {
  async createReview(reviewData) {
    try {
      const review = new Review(reviewData);
      await review.save();
      return review;
    } catch (error) {
      logger.error(`Review creation failed: ${error.message}`);
      throw new ErrorHandler(500, 'Internal Server Error');
    }
  }

  async getReviewsByProductId(productId: string) {
    try {
      const reviews = await Review.find({ productId });
      return reviews;
    } catch (error) {
      logger.error(`Failed to get reviews: ${error.message}`);
      throw new ErrorHandler(500, 'Internal Server Error');
    }
  }

  async deleteReview(reviewId: string) {
    try {
      const review = await Review.findByIdAndDelete(reviewId);
      if (!review) {
        throw new ErrorHandler(404, 'Review not found');
      }
      return review;
    } catch (error) {
      logger.error(`Review deletion failed: ${error.message}`);
      throw new ErrorHandler(500, 'Internal Server Error');
    }
  }
}