import { MongoClient, type Db } from 'mongodb';

const globalForMongo = globalThis as typeof globalThis & {
  _mongoClientPromise?: Promise<MongoClient>;
};

/**
 * Returns a cached MongoDB database instance suitable for Vercel serverless functions.
 */
export async function getDatabase(): Promise<Db> {
  const uri = import.meta.env.MONGODB_URI ?? process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI environment variable is not configured.');
  }

  if (!globalForMongo._mongoClientPromise) {
    const client = new MongoClient(uri);
    globalForMongo._mongoClientPromise = client.connect().catch((err) => {
      globalForMongo._mongoClientPromise = undefined;
      throw err;
    });
  }

  const client = await globalForMongo._mongoClientPromise;
  const dbName = import.meta.env.MONGODB_DB ?? process.env.MONGODB_DB ?? 'diva';
  return client.db(dbName);
}
