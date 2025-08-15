import { MongoClient } from 'mongodb';
import { logger } from './logger';

let client: MongoClient;

export async function getDbConnection(uri: string) {
  if (!client) {
    client = new MongoClient(uri, { useNewUrlParser: true, useUnifiedTopology: true });
    await client.connect();
    logger.info('Database connection established');
  }
  return client.db();
}

export async function closeDbConnection() {
  if (client) {
    await client.close();
    client = null;
    logger.info('Database connection closed');
  }
}