import { ObjectId } from 'mongodb';
import BaseRepository from './BaseRepository';

class CategoryRepository extends BaseRepository {
  constructor(db) {
    super(db, 'categories');
  }

  // Additional methods specific to category management can be added here
}

export default CategoryRepository;