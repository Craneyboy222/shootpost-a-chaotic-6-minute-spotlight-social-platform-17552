import { Db, Collection, ObjectId } from 'mongodb';

class BaseRepository {
  protected collection: Collection;

  constructor(db: Db, collectionName: string) {
    this.collection = db.collection(collectionName);
  }

  async findById(id: ObjectId) {
    try {
      return await this.collection.findOne({ _id: id });
    } catch (error) {
      throw new Error(`Unable to find document by ID: ${error.message}`);
    }
  }

  async create(document: any) {
    try {
      const result = await this.collection.insertOne(document);
      return result.ops[0];
    } catch (error) {
      throw new Error(`Unable to create document: ${error.message}`);
    }
  }

  async update(id: ObjectId, updateData: any) {
    try {
      await this.collection.updateOne({ _id: id }, { $set: updateData });
    } catch (error) {
      throw new Error(`Unable to update document: ${error.message}`);
    }
  }

  async delete(id: ObjectId) {
    try {
      await this.collection.deleteOne({ _id: id });
    } catch (error) {
      throw new Error(`Unable to delete document: ${error.message}`);
    }
  }
}

export default BaseRepository;