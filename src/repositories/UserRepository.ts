import { ObjectId } from 'mongodb';
import BaseRepository from './BaseRepository';

class UserRepository extends BaseRepository {
  constructor(db) {
    super(db, 'users');
  }

  async findByUsername(username: string) {
    try {
      return await this.collection.findOne({ username });
    } catch (error) {
      throw new Error(`Unable to find user by username: ${error.message}`);
    }
  }

  async addFriend(userId: ObjectId, friendId: ObjectId) {
    try {
      await this.collection.updateOne(
        { _id: userId },
        { $addToSet: { friendsList: friendId } }
      );
    } catch (error) {
      throw new Error(`Unable to add friend: ${error.message}`);
    }
  }

  async vandalizeProfile(userId: ObjectId, decorationId: ObjectId) {
    try {
      await this.collection.updateOne(
        { _id: userId },
        { $addToSet: { profileDecorations: decorationId } }
      );
    } catch (error) {
      throw new Error(`Unable to vandalize profile: ${error.message}`);
    }
  }
}

export default UserRepository;