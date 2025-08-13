import { MongoClient } from "mongodb";
import { MONGO_URL } from "./const";

export const dropCollection = async (DB, COLLECTION) => {
  const client = await MongoClient.connect(MONGO_URL, {});
  const db = client.db(DB);
  await db.collection(COLLECTION).drop();
  client.close();
};
