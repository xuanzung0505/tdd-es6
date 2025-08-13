export const MONGO_URL = process.env.MONGO_URL;
export const DB_NAME = process.env.NODE_ENV === "prod" ? "PROD_DB" : "TEST_DB";
export const USER_COLLECTION = "users";
