import { CartItemsSchema } from "../models/schemas.mts";
import { validator } from "./utils.mts";
import {
  type Address,
  type CartItem,
  type Checkout,
  type Order,
} from "../models/types.mts";
import orderModel from "../models/order.model.mts";
import EntityNotFoundError from "../errors/EntityNotFoundError.mts";
import type { OptionalId } from "mongodb";

const createOrder = async (checkout: Checkout) => {
  const address: Address = {
    street: checkout.street,
    street2: checkout.street2,
    city: checkout.city,
    state: checkout.usState,
    zipCode: checkout.postalCode,
    country: checkout.country,
  };
  const now = new Date();
  let parsedItems: unknown;
  try {
    parsedItems = JSON.parse(checkout.cartItems);
  } catch {
    throw new EntityNotFoundError({
      message: "cartItems must be valid JSON",
      statusCode: 400,
    });
  }
  validator(CartItemsSchema, parsedItems);
  const orderItems = parsedItems as CartItem[];
  const order: OptionalId<Order> = {
    userId: checkout.userId,
    firstName: checkout.firstName,
    lastName: checkout.lastName,
    status: "pending",
    cardNumber: checkout.cardNumber,
    cardExpiration: checkout.expiration,
    cardCode: Number(checkout.securityCode),
    shippingAddress: address,
    taxAmount: +checkout.taxAmount,
    shippingCost: +checkout.shippingCost,
    totalPrice: +checkout.totalPrice,
    orderItems,
    createdAt: now,
    modifiedAt: now,
  };

  let success = await orderModel.createOrder(order);
};

export default { createOrder };
