import { MongoClient } from 'mongodb';

let cachedClient = null;
let cachedUri = null;

/**
 * Connects to MongoDB Atlas using the URI stored in Cloudflare Worker secrets.
 * Reuses the client across warm requests for the same URI.
 */
export async function getDb(env) {
  const uri = env?.MONGODB_URI || process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI is not configured in environment secrets.');
  }

  if (cachedClient && cachedUri === uri) {
    return cachedClient.db('lost_and_found');
  }

  const client = new MongoClient(uri, {
    maxPoolSize: 5,
    serverSelectionTimeoutMS: 5000,
    connectTimeoutMS: 5000,
  });

  await client.connect();
  cachedClient = client;
  cachedUri = uri;

  return client.db('lost_and_found');
}
