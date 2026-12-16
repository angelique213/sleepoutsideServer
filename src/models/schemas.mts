import type { JSONSchema7 } from "json-schema";
import { USStates } from "./types.mts";

declare module "json-schema" {
  export interface JSONSchema7 {
    instanceof?: string | string[];
    objectId?: boolean;
  }
}

const stringSchema: JSONSchema7 = { type: "string" };
const numberSchema: JSONSchema7 = { type: "number" };
const dateSchema: JSONSchema7 = { instanceof: "Date" };
const stateSchema: JSONSchema7 = { type: "string", enum: [...USStates] };

const colorSchema: JSONSchema7 = {
  type: "object",
  properties: {
    colorCode: stringSchema,
    colorName: stringSchema,
    colorChipImageSrc: stringSchema,
    colorPreviewImageSrc: stringSchema,
  },
  required: [
    "colorCode",
    "colorName",
    "colorChipImageSrc",
    "colorPreviewImageSrc",
  ],
};

const addressSchema: JSONSchema7 = {
  type: "object",
  properties: {
    street: stringSchema,
    street2: stringSchema,
    city: stringSchema,
    state: stateSchema,
    zipCode: stringSchema,
    country: stringSchema,
  },
  required: ["street", "city", "state", "zipCode", "country"],
};

const cartItemSchema: JSONSchema7 = {
  type: "object",
  properties: {
    productId: stringSchema,
    productName: stringSchema,
    price: numberSchema,
    finalPrice: numberSchema,
    productImageSrc: stringSchema,
    productUrl: stringSchema,
    productCategory: stringSchema,
    productColor: colorSchema,
    productSize: stringSchema,
    productZipper: stringSchema,
    quantity: { type: "integer", minimum: 1 },
  },
  required: [
    "productId",
    "productName",
    "price",
    "finalPrice",
    "productImageSrc",
    "productUrl",
    "productCategory",
    "quantity",
  ],
};

export const CartItemsSchema: JSONSchema7 = {
  type: "array",
  items: cartItemSchema,
};

export const ProductSchema: JSONSchema7 = {
  $schema: "http://json-schema.org/draft-07/schema#",
  title: "Product",
  type: "object",
  properties: {
    _id: stringSchema,
    id: stringSchema,
    quantity: numberSchema,
    isClearance: { type: "boolean" },
    category: {
      type: "string",
      enum: ["tents", "backpacks", "sleeping-bags", "hammocks"],
    },
    isNew: { type: "boolean" },
    url: stringSchema,
    reviews: {
      type: "object",
      properties: {
        reviewsUrl: stringSchema,
        reviewCount: numberSchema,
        averageRating: numberSchema,
      },
      required: ["reviewsUrl", "reviewCount", "averageRating"],
    },
    nameWithoutBrand: stringSchema,
    name: stringSchema,
    images: {
      type: "object",
      properties: {
        primarySmall: stringSchema,
        primaryMedium: stringSchema,
        primaryLarge: stringSchema,
        primaryExtraLarge: stringSchema,
        extraImages: {
          type: "array",
          items: {
            type: "object",
            properties: { title: stringSchema, src: stringSchema },
            required: ["title", "src"],
          },
        },
      },
      required: [
        "primarySmall",
        "primaryMedium",
        "primaryLarge",
        "primaryExtraLarge",
        "extraImages",
      ],
    },
    sizesAvailable: {
      type: "object",
      properties: {
        zipper: { type: "array", items: stringSchema },
        size: { type: "array", items: stringSchema },
      },
      required: ["zipper", "size"],
    },
    colors: { type: "array", items: colorSchema },
    descriptionHtmlSimple: stringSchema,
    suggestedRetailPrice: numberSchema,
    brand: {
      type: "object",
      properties: {
        id: stringSchema,
        url: stringSchema,
        productsUrl: stringSchema,
        logoSrc: stringSchema,
        name: stringSchema,
      },
      required: ["id", "url", "productsUrl", "logoSrc", "name"],
    },
    listPrice: numberSchema,
    finalPrice: numberSchema,
  },
  required: [
    "_id",
    "id",
    "isClearance",
    "category",
    "isNew",
    "url",
    "reviews",
    "nameWithoutBrand",
    "name",
    "images",
    "sizesAvailable",
    "colors",
    "descriptionHtmlSimple",
    "suggestedRetailPrice",
    "brand",
    "listPrice",
    "finalPrice",
  ],
};

export const UserSchema: JSONSchema7 = {
  $schema: "http://json-schema.org/draft-07/schema#",
  title: "User",
  type: "object",
  properties: {
    _id: { objectId: true },
    email: stringSchema,
    passwordHash: stringSchema,
    firstName: stringSchema,
    lastName: stringSchema,
    address: addressSchema,
    phoneNumbers: {
      type: "array",
      items: {
        type: "object",
        properties: { type: stringSchema, number: stringSchema },
        required: ["type", "number"],
      },
    },
    cart: { type: "array", items: cartItemSchema },
    createdAt: dateSchema,
    modifiedAt: dateSchema,
  },
  required: [
    "_id",
    "email",
    "passwordHash",
    "firstName",
    "lastName",
    "createdAt",
    "modifiedAt",
  ],
};

export const NewUserSchema: JSONSchema7 = {
  ...UserSchema,
  title: "New user",
  required: UserSchema.required?.filter((field) => field !== "_id"),
};

export const CheckoutSchema: JSONSchema7 = {
  $schema: "http://json-schema.org/draft-07/schema#",
  title: "Checkout",
  type: "object",
  properties: {
    userId: stringSchema,
    firstName: stringSchema,
    lastName: stringSchema,
    street: stringSchema,
    street2: stringSchema,
    city: stringSchema,
    usState: stateSchema,
    postalCode: stringSchema,
    country: stringSchema,
    cardNumber: stringSchema,
    expiration: stringSchema,
    securityCode: stringSchema,
    cartItems: stringSchema,
    totalPrice: stringSchema,
    taxAmount: stringSchema,
    shippingCost: stringSchema,
  },
  required: [
    "userId",
    "firstName",
    "lastName",
    "street",
    "street2",
    "city",
    "usState",
    "postalCode",
    "country",
    "cardNumber",
    "expiration",
    "securityCode",
    "cartItems",
    "totalPrice",
    "taxAmount",
    "shippingCost",
  ],
};

export const OrderSchema: JSONSchema7 = {
  $schema: "http://json-schema.org/draft-07/schema#",
  title: "Order",
  type: "object",
  properties: {
    _id: { objectId: true },
    userId: stringSchema,
    firstName: stringSchema,
    lastName: stringSchema,
    status: {
      type: "string",
      enum: ["pending", "processing", "shipped", "delivered"],
    },
    cardNumber: stringSchema,
    cardExpiration: stringSchema,
    cardCode: numberSchema,
    shippingAddress: addressSchema,
    orderItems: CartItemsSchema,
    createdAt: dateSchema,
    modifiedAt: dateSchema,
    totalPrice: numberSchema,
    shippingCost: numberSchema,
    taxAmount: numberSchema,
  },
  required: [
    "_id",
    "userId",
    "firstName",
    "lastName",
    "status",
    "cardNumber",
    "cardExpiration",
    "cardCode",
    "shippingAddress",
    "orderItems",
    "createdAt",
    "modifiedAt",
    "totalPrice",
    "shippingCost",
    "taxAmount",
  ],
};

export const AlertSchema: JSONSchema7 = {
  $schema: "http://json-schema.org/draft-07/schema#",
  title: "Alert",
  type: "object",
  properties: {
    _id: stringSchema,
    title: stringSchema,
    type: { type: "string", enum: ["warning", "info", "promotion"] },
    status: { type: "string", enum: ["active", "inactive"] },
    createdAt: dateSchema,
    modifiedAt: dateSchema,
  },
  required: ["_id", "title", "type", "status", "createdAt", "modifiedAt"],
};
