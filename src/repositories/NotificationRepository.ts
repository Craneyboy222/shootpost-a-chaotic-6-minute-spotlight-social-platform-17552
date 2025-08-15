import { ObjectId } from 'mongodb';
import BaseRepository from './BaseRepository';

class NotificationRepository extends BaseRepository {
  constructor(db) {
    super(db, 'notifications');
  }

  // Additional methods specific to notification management can be added here
}

export default NotificationRepository;