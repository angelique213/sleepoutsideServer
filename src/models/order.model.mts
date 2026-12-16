import mongodb from "../database/index.mts";
import type { Order } from "./types.mts";
import type { OptionalId } from "mongodb";

async function createOrder(order: OptionalId<Order>): Promise<boolean> {
  const result = await mongodb.getDb().collection<OptionalId<Order>>("orders").insertOne(order);
  return result.acknowledged;
}

export default {
  createOrder,
};
