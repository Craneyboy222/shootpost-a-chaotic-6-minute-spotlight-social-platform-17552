import { ObjectId } from 'mongodb';
import BaseRepository from './BaseRepository';

class ReviewRepository extends BaseRepository {
  constructor(db) {
    super(db, 'reviews');
  }

  // Additional methods specific to review management can be added here
}

export default ReviewRepository;