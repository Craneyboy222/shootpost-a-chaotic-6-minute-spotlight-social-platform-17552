import { ObjectId } from 'mongodb';
import BaseRepository from './BaseRepository';

class OrderRepository extends BaseRepository {
  constructor(db) {
    super(db, 'orders');
  }

  // Additional methods specific to order management can be added here
}

export default OrderRepository;