import { MongoClient } from "mongodb";
import { expect } from "chai";
import { fakeUsers, notExistUsername } from "./fakeData";
import services from "./services";
import { dropCollection } from "./mongo";
import { DB_NAME, MONGO_URL, USER_COLLECTION } from "./const";

describe("test a real call to DB to fetch user by username", () => {
  afterEach(async () => {
    await dropCollection(DB_NAME, USER_COLLECTION);
  });

  it("get the correct user from db given a username", async () => {
    const client = await MongoClient.connect(MONGO_URL, {});
    const dbClient = client.db(DB_NAME);
    await dbClient.collection(USER_COLLECTION).insertMany(fakeUsers);
    const actual = await services.getUserByUsername("abc");
    const finalDBState = await dbClient
      .collection(USER_COLLECTION)
      .find()
      .toArray();

    const expected = fakeUsers[0];
    expect(actual).excludingEvery("_id").to.deep.equal(expected);
    expect(finalDBState).excludingEvery("_id").to.deep.equal(fakeUsers);
  });

  it("return null from db if username not exists", async () => {
    const client = await MongoClient.connect(MONGO_URL, {});
    const dbClient = client.db(DB_NAME);
    await dbClient.collection(USER_COLLECTION).insertMany(fakeUsers);
    const actual = await services.getUserByUsername(notExistUsername);
    expect(actual).to.be.null;
  });
});
