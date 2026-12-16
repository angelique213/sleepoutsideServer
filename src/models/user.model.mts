import type { User } from "./types.mts";
import type { OptionalId } from "mongodb";
import mongodb from "../database/index.mts";

async function getUserByEmail(email: string): Promise<User | null> {
  const user = await mongodb
    .getDb()
    .collection<User>("users")
    .findOne({ email });

  return user;
}

async function createUser(user: OptionalId<User>): Promise<boolean> {
  const result = await mongodb.getDb().collection<OptionalId<User>>("users").insertOne(user);
  return result.acknowledged;
}

export default {
  getUserByEmail,
  createUser,
};
