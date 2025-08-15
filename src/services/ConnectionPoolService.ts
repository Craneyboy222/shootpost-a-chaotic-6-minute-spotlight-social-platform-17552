import { MongoClientOptions, MongoClient } from 'mongodb';

class ConnectionPoolService {
  private options: MongoClientOptions = {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    poolSize: 10 // Example pool size
  };

  public createClient(uri: string): MongoClient {
    return new MongoClient(uri, this.options);
  }
}

export default new ConnectionPoolService();