import { ObjectId } from 'mongodb';
import BaseRepository from './BaseRepository';

class ProductRepository extends BaseRepository {
  constructor(db) {
    super(db, 'products');
  }

  // Additional methods specific to product management can be added here
}

export default ProductRepository;