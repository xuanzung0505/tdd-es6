import { MongoClient } from "mongodb";
import { DB_NAME, MONGO_URL, USER_COLLECTION } from "./const.js";

export const getUserByUsername = async (username) => {
  const client = await MongoClient.connect(MONGO_URL, {});
  const clientDB = client.db(DB_NAME);
  const result = await clientDB
    .collection(USER_COLLECTION)
    .findOne({ username });
  client.close();
  return result;
};

export default {
  getUserByUsername,
};
