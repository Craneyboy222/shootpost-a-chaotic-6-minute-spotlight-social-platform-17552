import { MongoClient, Db } from 'mongodb';

class DatabaseService {
  private db: Db | null = null;
  private client: MongoClient | null = null;

  public async connect(uri: string, dbName: string): Promise<void> {
    try {
      this.client = new MongoClient(uri, { useNewUrlParser: true, useUnifiedTopology: true });
      await this.client.connect();
      this.db = this.client.db(dbName);
      console.log('Database connected successfully');
    } catch (error) {
      console.error('Database connection failed:', error);
      throw error;
    }
  }

  public getDb(): Db {
    if (!this.db) {
      throw new Error('Database not connected');
    }
    return this.db;
  }

  public async disconnect(): Promise<void> {
    if (this.client) {
      await this.client.close();
      console.log('Database disconnected successfully');
    }
  }
}

export default new DatabaseService();